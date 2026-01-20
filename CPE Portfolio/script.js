// Simple small interactions: year, resume, basic reveal
document.getElementById('year').textContent = new Date().getFullYear();

// Typing-like emphasis for role line (subtle)
(function(){
  const el = document.getElementById('role-line');
  if(!el) return;
  const text = "Hi, I'm Hanz Miguel Deanon";
  el.textContent = '';
  let i=0;
  function step(){
    if(i<=text.length){
      el.textContent = text.slice(0,i);
      i++;
      setTimeout(step, 18 + Math.random()*18);
    }
  }
  step();
})();

// Simple fade-in for sections
document.addEventListener('DOMContentLoaded', ()=>{
  const sections = document.querySelectorAll('.glass.section, .hero');
  sections.forEach((s, idx)=>{
    s.style.opacity = 0;
    s.style.transform = 'translateY(12px)';
    setTimeout(()=>{
      s.style.transition = 'opacity 450ms ease, transform 450ms ease';
      s.style.opacity = 1;
      s.style.transform = 'translateY(0)';
    }, 120 * idx);
  });
  // Animate skill bars when visible
  const skillBars = document.querySelectorAll('.skill-bar');
  function revealSkillBar(bar){
    const percent = parseInt(bar.getAttribute('data-percent') || '0', 10);
    const fill = bar.querySelector('.skill-fill');
    if(fill){
      // add percent label if not present
      if(!bar.nextElementSibling || !bar.nextElementSibling.classList || !bar.nextElementSibling.classList.contains('skill-percent')){
        const p = document.createElement('div');
        p.className = 'skill-percent';
        p.textContent = percent + '%';
        bar.parentNode.appendChild(p);
      }
      // animate width
      requestAnimationFrame(()=>{ fill.style.width = percent + '%'; });
    }
  }

  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries, obs)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){ revealSkillBar(en.target); obs.unobserve(en.target); }
      });
    }, {threshold:0.25});
    skillBars.forEach(b=> io.observe(b));
  } else {
    skillBars.forEach(b=> revealSkillBar(b));
  }

  // Setup filter buttons for Projects and Experience
  const filterGroups = document.querySelectorAll('.filters');
  filterGroups.forEach(group => {
    const buttons = Array.from(group.querySelectorAll('.filter-btn'));
    const section = group.closest('section');
    if(!section) return;
    const projectsContainer = section.querySelector('.projects-grid');
    const experienceContainer = section.querySelector('.experience-list');
    const items = projectsContainer ? Array.from(projectsContainer.querySelectorAll('.project')) : (experienceContainer ? Array.from(experienceContainer.querySelectorAll('.experience')) : []);

    function applyFilter(filter){
      items.forEach(it => {
        const type = it.getAttribute('data-type') || '';
        if(filter === 'all' || type === filter){ it.classList.remove('hidden'); }
        else { it.classList.add('hidden'); }
      });
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', ()=>{
        buttons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter') || 'all';
        applyFilter(filter);
      });
    });
  });

  // Certificates toggle
  const toggleCerts = document.getElementById('toggleCerts');
  const certList = document.getElementById('certList');
  if(toggleCerts && certList){
    toggleCerts.addEventListener('click', ()=>{
      const isHidden = certList.classList.toggle('hidden');
      certList.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
      const expanded = toggleCerts.getAttribute('aria-expanded') === 'true';
      toggleCerts.setAttribute('aria-expanded', (!expanded).toString());
    });
  }
});

// Resume download action (if file present) - if not, opens mail compose as fallback
const downloadResume = document.getElementById('downloadResume');
downloadResume && downloadResume.addEventListener('click', (e)=>{
  e.preventDefault();
  // If you add a 'resume.pdf' file, change path here
  const resumePath = './resume.pdf';
  fetch(resumePath, {method:'HEAD'}).then(r=>{
    if(r.ok){ window.location.href = resumePath; }
    else{ window.location.href = 'mailto:youremail@example.com?subject=Resume%20Request%20-%20Hanz%20Miguel%20Deanon'; }
  }).catch(()=>{
    window.location.href = 'mailto:youremail@example.com?subject=Resume%20Request%20-%20Hanz%20Miguel%20Deanon';
  });
});
