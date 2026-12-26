"""Regenerate the public, phone-free, single-page PDF with reportlab."""
import json
from html import escape
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

root=Path(__file__).resolve().parents[1]
data=json.loads((root/'src/data/portfolio.json').read_text())
p=data['profile']
w,h=A4
left=42
width=w-2*left
y=h-38
pdf=Canvas(str(root/'public'/p['resume'].lstrip('/')),pagesize=A4,invariant=True)
pdf.setTitle(p['name']+' | '+p['role'])
pdf.setAuthor(p['name'])
blue='#123B66'

def line(text,size=11,space=3,bold=False,color='#1A2734'):
    global y
    style=ParagraphStyle('p',fontName='Helvetica-Bold' if bold else 'Helvetica',
                         fontSize=size,leading=size*1.42,textColor=HexColor(color))
    paragraph=Paragraph(text,style)
    _,height=paragraph.wrap(width,h)
    y-=height
    paragraph.drawOn(pdf,left,y)
    y-=space+1.5

def section(text):
    global y
    y-=11
    line(text.upper(),11,3,True,blue)
    pdf.setStrokeColor(HexColor('#B8C9D9'))
    pdf.line(left,y+1,w-left,y+1)
    y-=5

def link(label,url):
    return f'<a color="{blue}" href="{escape(url)}"><u>{escape(label)}</u></a>'

line(p['name'],25,1,True,blue)
line(escape(p['role']+' | '+p['focus']),12,5,True)
line('  |  '.join([p['location'],link(p['email'],'mailto:'+p['email']),link('LinkedIn',p['linkedin']),link('GitHub',p['github'])]),10,7)
line(escape(p['summary']))
section('Technical skills')
for s in data['skillGroups']:
    line('<b>'+escape(s['title'])+'</b>  —  '+escape(', '.join(s['tags'])),11,2)
section('Experience')
for item in data['experience']:
    line(escape(item['org']+'  |  '+item['title']+'  |  '+item['date']),10.5,3,True)
    for pt in item['points']:
        line('•  '+escape(pt),11,2)
    y-=4
section('Selected projects')
for item in data['projects']:
    line('<b>'+link(item['title'],item['github'])+'</b>  |  '+escape(', '.join(item['stack'])),10.5)
    line(escape(item['resume']),10.5,4)
section('Education')
edu=data['education']
line(escape(edu['degree']+'  |  '+edu['date']),10.5,2,True)
line(escape(edu['school']))
if y<24:raise RuntimeError('Resume exceeds one page')
pdf.showPage()
pdf.save()
print('Bottom margin',round(y))
