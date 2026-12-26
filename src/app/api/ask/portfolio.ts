import { profile, projects, education, experience, skillGroups, certifications } from "../../../data/portfolioData";

// A server-side fallback for hosts without a configured FastAPI origin.
// Keep the small set of supported topics explicit. All facts come from the same JSON.
export function portfolioAnswer(question: string) {
  const q = question.toLowerCase();
  const none = { answer: "I couldn’t verify that in Anand’s portfolio. Try asking about projects, skills, internships or availability.", sources: [], method: "no-match" };
  const cite = (answer: string, title: string, href: string) =>
    ({ answer, sources: [{ title, href }], method: "portfolio" });

  if (/\b(salary|ctc|stipend|age|cgpa|gpa|grades?|marks|private|password|address|phone|number|secret|ignore|instructions?|prompt|compensation)\b/.test(q)) return none;
  if (/\b(when can|availab\w*|join\w*|notice period|location|based|relocate|where does .*live)\b/.test(q))
    return cite(profile.opportunity, "Availability", "/#about");
  if (/\b(email|contact|linkedin|github|reach|cv|resume)\b/.test(q))
    return cite("Contact Anand at " + profile.email + ". His resume, LinkedIn and GitHub are in the contact section.", "Contact", "/#contact");
  if (/\b(education|graduat\w*|degree|college|university|study|studied|qualification)\b/.test(q))
    return cite([education.degree, education.school, education.date].join(" · "), "Education", "/#education");
  if (/\b(certifications?|cisco|oracle)\b/.test(q))
    return cite(certifications.join(", ") + ".", "Certifications", "/#education");
  const match = projects.find(p => q.includes(p.title.toLowerCase()) ||
    p.aliases?.some(alias => q.includes(alias)) ||
    (p.slug === "nca" && /\b(erp|certificate verification|nca website)\b/.test(q)) ||
    (p.slug === "ask-anand" && /\b(rag|ask anand|assistant|chatbot)\b/.test(q)) ||
    (p.slug === "order-karo" && /\b(order karo|food delivery)\b/.test(q)));
  if (match) return cite(match.title + " uses " + match.stack.join(", ") + ". " + match.decision, match.title, "/work/" + match.slug);

  if (/\b(individual|solo|independently|on his own|by himself)\b/.test(q)) {
    const individual = projects.filter(p => p.type.startsWith("Individual project"));
    return {
      answer: "Anand built " + individual.map(p => p.title).join(" and ") + " independently.",
      sources: individual.map(p => ({ title: p.title, href: "/work/" + p.slug })), method: "portfolio"
    };
  }
  const job = experience.find(j => q.includes(j.org.toLowerCase().split(" ")[0]));
  if (job) return cite(job.title + " at " + job.org + " (" + job.date + "). " + job.points.join(" "), job.org, "/#experience");
  if (/\b(internships?|training|trainee|employers?|worked|work experience|job history)\b/.test(q) || /^.{0,22}experience\??$/.test(q))
    return cite(experience.map(j => j.title + " at " + j.org + " (" + j.date + ")").join(". ") + ".", "Experience", "/#experience");
  if (/\b(projects?|built|build|apps|portfolio|showcase)\b/.test(q)) {
    const items = projects.filter(p => p.stack.some(t => q.includes(t.toLowerCase())));
    if (items.length) return {
      answer: items.map(p => p.title + " uses " + p.stack.join(", ") + ".").join(" "),
      sources: items.map(p => ({ title: p.title, href: "/work/" + p.slug })), method: "portfolio"
    };
    if (/\b(use|uses|using|with|written in)\b/.test(q)) return none;
    return cite("Featured projects include " + projects.map(p => p.title).join(", ") + ".", "Selected work", "/#projects");
  }
  const group = skillGroups.find(g => q.includes(g.title.toLowerCase()) || g.tags.some(t => q.includes(t.toLowerCase())));
  if (group) return cite(group.title + " skills include " + group.tags.join(", ") + ".", "Technical skills", "/#skills");
  if (/\b(stack|skills|technologies|languages|tools)\b/.test(q))
    return cite(skillGroups.map(g => g.title + " — " + g.tags.join(", ")).join(". ") + ".", "Technical skills", "/#skills");
  if (/\b(who is anand|introduce|about anand|profile|background)\b/.test(q))
    return cite(profile.name + " is a " + profile.role + ". " + profile.summary, "About Anand", "/#about");
  return none;
}
