const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        burger.classList.toggle('toggle');
    });
}

const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        let windowHeight = window.innerHeight;
        let revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) el.classList.add('active');
    });
}

const issueData = {
    causes: { 
        title: "The Root Causes of Systemic Corruption", 
        content: `Corruption in the Philippines is not just about individual greed; it is a systemic disease. 
        
        At the heart of the problem are political dynasties that have controlled provinces for generations, creating a "pay-to-play" environment. When power is concentrated in the hands of a few, accountability vanishes. Furthermore, the lack of a strong Freedom of Information (FOI) law across all levels of government allows transactions to remain hidden from the public eye. 
        
        To fix this, we must address the "padrino" system, where loyalty to a person replaces loyalty to the law.` 
    },
    healthcare: { 
        title: "The Healthcare Crisis: A Matter of Life and Death", 
        content: `When public health funds are diverted, the most vulnerable citizens suffer the most. 
        
        Every year, billions of pesos intended for PhilHealth and community hospitals are lost to "ghost" patients or overpriced medical supplies. This results in rural health units having no basic medicine, nurses being underpaid and forced to work abroad, and families being buried in debt just to pay for a single surgery. 
        
        Corruption in healthcare isn't just a financial crime—it is a human rights violation that costs thousands of Filipino lives every single day.` 
    },
    education: { 
        title: "Education: Stealing the Future of the Youth", 
        content: `The Department of Education often receives the largest budget, but it is also a massive target for procurement fraud. 
        
        We see the results in every "back-to-school" season: overpriced laptops for teachers that are years out of date, textbooks filled with errors, and classrooms that exist only on paper. When a contractor wins a bid through a bribe rather than quality, our children are the ones who lose. 
        
        Education is the primary ladder for the poor to escape poverty; corruption cuts the rungs off that ladder before they can even start climbing.` 
    },
    infrastructure: { 
        title: "Infrastructure & Ghost Projects: The Concrete Waste", 
        content: `The Philippines is famous for its "Build, Build, Build" initiatives, but beneath the concrete lies a web of kickbacks. 
        
        Common practices include 'Standard SOP' (kickbacks) ranging from 10% to 40% of the total project cost. This leads to substandard materials—roads that develop cracks after just one rainy season and bridges that are never finished. 
        
        Ghost projects are even worse: these are infrastructure projects that are fully paid for by the government but never actually built. This wastes taxpayer money that could have been used for social services.` 
    },
    justice: { 
        title: "The Justice Gap: One Law for the Rich, Another for the Poor", 
        content: `In the Philippines, justice is often a luxury that only the wealthy can afford. 
        
        Corruption in the judiciary and law enforcement leads to "justice for sale." Powerful individuals can stall cases for decades until the public forgets, while the poor languish in overcrowded jails for years without a trial for minor offenses. 
        
        When judges and prosecutors are influenced by political pressure or bribes, the rule of law collapses, and the people lose faith in the very system that is supposed to protect them.` 
    },
    economy: { 
        title: "Economic Stagnation: The Hidden Tax on Progress", 
        content: `Corruption is the biggest deterrent to foreign investment. 
        
        Investors are wary of entering the Philippine market because of the high "cost of doing business"—a polite term for bribes required at every level of the bureaucracy. This stifles competition and allows monopolies to thrive, leading to higher prices for electricity, internet, and food. 
        
        By eliminating red tape and the "under-the-table" culture, we could create millions of jobs and lower the cost of living for every Filipino family.` 
    },
    lgus: { 
        title: "Local Government: The Frontlines of Corruption", 
        content: `While national scandals grab headlines, it is the corruption at the Barangay and Municipal levels that affects us daily. 
        
        From the distribution of "Ayuda" (financial aid) being limited to political supporters, to the requirement of "fixer fees" for simple permits, local corruption creates a culture of dependency. 
        
        True change must start at the grassroots. When local officials are held accountable for every peso of the Internal Revenue Allotment (IRA), communities begin to thrive.` 
    },
    unity: { 
        title: "The Path Forward: Shattering the Silence", 
        content: `The most powerful weapon against corruption is a public that refuses to be silent. 
        
        The solution involves a three-pronged approach: 
        1. Digital Transparency: Moving all government transactions to blockchain or transparent digital ledgers to eliminate "middlemen."
        2. Civic Education: Teaching the youth to vote based on platforms, not personalities.
        3. Protection for Whistleblowers: Ensuring that those who speak the truth are protected from retaliation.
        
        We have the power to reclaim our country. The silence ends when we start demanding the transparency we deserve.` 
    }
};

function loadDetailContent() {
    const params = new URLSearchParams(window.location.search);
    const key = params.get('issue');
    const titleEl = document.getElementById('detailTitle');
    const contentEl = document.getElementById('detailContent');
    if (key && issueData[key]) {
        titleEl.innerText = issueData[key].title;
        contentEl.innerText = issueData[key].content;
    }
}

const postBtn = document.getElementById('postBtn');
if (postBtn) {
    postBtn.onclick = () => {
        const input = document.getElementById('commentInput');
        const list = document.getElementById('commentList');
        if (input.value.trim() === "") return;
        const div = document.createElement('div');
        div.className = 'comment-item';
        div.innerHTML = `<strong>Citizen</strong><p>${input.value}</p><small>${new Date().toLocaleDateString()}</small>`;
        list.prepend(div);
        input.value = "";
    }
}

navSlide();
window.addEventListener('scroll', reveal);
reveal();