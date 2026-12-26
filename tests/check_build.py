"""Run against a local production server. No browser or third-party test runner required."""
import json
import os
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

base=os.getenv("TEST_URL","http://127.0.0.1:3000")
data=json.loads((Path(__file__).resolve().parents[1]/"src/data/portfolio.json").read_text())


class BuildChecks(unittest.TestCase):
    def get(self,path):
        with urlopen(base+path,timeout=12) as response:
            self.assertEqual(response.status,200)
            return response.read()

    def test_profile_and_assets(self):
        html=self.get("/").decode()
        for item in ["ANAND","BAJPAI","Ask Anand AI","Recruiter","View work",data["profile"]["resume"]]:
            self.assertIn(item,html)
        for path in ("/signal.webp","/work/verification.webp"):
            self.assertEqual(self.get(path)[:4],b"RIFF")
        self.assertTrue(self.get(data["profile"]["resume"]).startswith(b"%PDF-"))

    def test_gallery_order_and_loop(self):
        html = self.get("/").decode()
        order = ["nca", "amul", "kaam-setu", "order-karo", "ask-anand"]
        self.assertEqual([p["slug"] for p in data["projects"]], order)
        positions = [html.index('id="project-'+slug+'"') for slug in order]
        self.assertEqual(positions, sorted(positions))
        self.assertEqual(html.count('class="tech-marker"'), 13)
        for label in ["HTML", "CSS", "JavaScript", "ChatGPT", "Claude", "Gemini"]:
            self.assertRegex(html, r'class="tech-marker"[^>]*>'+label+r'</span>')
        for index, slug in enumerate(order):
            case = self.get("/work/"+slug).decode()
            following = order[(index+1) % len(order)]
            self.assertRegex(case, r'class="next-case"[^>]+href="/work/'+following+r'/?"')

    def test_all_cases(self):
        for item in data["projects"]:
            with self.subTest(slug=item["slug"]):
                html=self.get("/work/"+item["slug"]).decode()
                self.assertIn(item["title"],html)
                self.assertIn(item["github"],html)
                self.assertEqual(self.get("/work/"+item["image"]+".webp")[:4],b"RIFF")
        with self.assertRaises(HTTPError) as err:
            self.get("/work/unknown")
        self.assertEqual(err.exception.code,404)

    def post(self,q):
        req=Request(base+"/api/ask",json.dumps({"question":q}).encode(),{"Content-Type":"application/json"})
        with urlopen(req,timeout=13) as response:
            return json.load(response)

    def test_individual_projects(self):
        for query, slug in [("Amul", "amul"), ("KaamSetu", "kaam-setu"), ("Kaam Setu", "kaam-setu")]:
            self.assertEqual(self.post(query)["sources"][0]["href"], "/work/"+slug)
        answer = self.post("Which projects did he build independently?")
        self.assertEqual([x["href"] for x in answer["sources"]], ["/work/amul", "/work/kaam-setu"])
        self.assertEqual(self.get("/work/amul-shop.webp")[:4], b"RIFF")

    def test_citations(self):
        for question in ["Tell me about NCA ERP","What is his education?","Tell me about internships","How can I contact him?"]:
            answer=self.post(question)
            self.assertTrue(answer["sources"])
            for source in answer["sources"]:
                path,_,fragment=source["href"].partition("#")
                doc=self.get(path).decode()
                if fragment:
                    self.assertIn('id="'+fragment+'"',doc)
        self.assertEqual(self.post("What is his salary?")["sources"],[])

    def test_rejects_invalid_queries(self):
        for bad in ["","a"*301,123]:
            with self.assertRaises(HTTPError) as err:
                self.post(bad)
            self.assertEqual(err.exception.code,400)


if __name__=="__main__":
    unittest.main()
