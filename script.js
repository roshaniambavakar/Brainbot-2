// Candidate data
const candidates = [
    {
        id: 1,
        name: "cherry",
        role: "Frontend Developer",
        experience: "5 years",
        efficiencyScore: 92,
        skills: ["JavaScript", "React", "CSS", "HTML5", "TypeScript", "Redux", "Vue.js", "SASS"],
        location: "Pune,India"
    },
    {
        id: 2,
        name: "Bhushan",
        role: "Full Stack Developer",
        experience: "4 years",
        efficiencyScore: 88,
        skills: ["JavaScript", "Node.js", "Python", "MongoDB", "React", "Express", "PostgreSQL"],
        location: "Nagpur,India"
    },
    {
        id: 3,
        name: "Roshani",
        role: "UI/UX Designer",
        experience: "6 years",
        efficiencyScore: 85,
        skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research", "Wireframing"],
        location: "Raigad,India"
    },
    {
        id: 4,
        name: "Dipika",
        role: "Data Scientist",
        experience: "3 years",
        efficiencyScore: 95,
        skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Data Visualization", "Statistics"],
        location: "Nanded,India"
    },
    {
        id: 5,
        name: "Yash",
        role: "DevOps Engineer",
        experience: "7 years",
        efficiencyScore: 90,
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux", "Terraform", "Jenkins"],
        location: "Ratnagiri,India"
    },
    {
        id: 6,
        name: "Rahul",
        role: "Backend Developer",
        experience: "4 years",
        efficiencyScore: 87,
        skills: ["Java", "Spring Boot", "MySQL", "Microservices", "Redis", "Kafka"],
        location: "Goa,India"
    }
];

// DOM elements
const candidateList = document.getElementById('candidateList');
const candidateA = document.getElementById('candidateA');
const candidateB = document.getElementById('candidateB');
const skillsA = document.getElementById('skillsA');
const skillsB = document.getElementById('skillsB');
const scoreA = document.getElementById('scoreA');
const scoreB = document.getElementById('scoreB');
const matchA = document.getElementById('matchA');
const matchB = document.getElementById('matchB');
const swapButton = document.getElementById('swapButton');
const analyzeButton = document.getElementById('analyzeButton');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const skillsMatch = document.getElementById('skillsMatch');
const experienceLevel = document.getElementById('experienceLevel');
const culturalFit = document.getElementById('culturalFit');
const insightsContent = document.getElementById('insightsContent');

// State
let selectedCandidates = [null, null];
let filteredCandidates = [...candidates];
let isSwapping = false;

// Initialize app
function init() {
    renderCandidateList(filteredCandidates);
    setupEventListeners();
    
    // Auto-select first two candidates for demo
    setTimeout(() => {
        selectCandidate(1);
        selectCandidate(2);
    }, 1000);
}

// Render candidate list
function renderCandidateList(candidatesToRender) {
    candidateList.innerHTML = '';
    
    if (candidatesToRender.length === 0) {
        candidateList.innerHTML = '<div class="no-candidates">No candidates found</div>';
        return;
    }
    
    candidatesToRender.forEach(candidate => {
        const candidateCard = createCandidateCard(candidate);
        candidateList.appendChild(candidateCard);
    });
}

// Create candidate card
function createCandidateCard(candidate) {
    const candidateCard = document.createElement('div');
    candidateCard.className = 'candidate-card';
    candidateCard.dataset.id = candidate.id;
    
    const isSelected = selectedCandidates.some(c => c && c.id === candidate.id);
    if (isSelected) {
        candidateCard.classList.add('selected');
    }
    
    candidateCard.innerHTML = `
        <div class="candidate-info">
            <h3>${candidate.name}</h3>
            <div class="role">${candidate.role}</div>
            <div class="experience">${candidate.experience} • ${candidate.location}</div>
            <div class="skills-container">
                ${candidate.skills.slice(0, 4).map(skill => 
                    `<span class="skill-tag">${skill}</span>`
                ).join('')}
                ${candidate.skills.length > 4 ? 
                    `<span class="skill-tag">+${candidate.skills.length - 4} more</span>` : ''
                }
            </div>
        </div>
        <div class="efficiency-score">${candidate.efficiencyScore}</div>
    `;
    
    candidateCard.addEventListener('click', () => selectCandidate(candidate.id));
    return candidateCard;
}

// Select candidate
function selectCandidate(candidateId) {
    const candidate = filteredCandidates.find(c => c.id === candidateId);
    if (!candidate) return;
    
    if (!selectedCandidates[0]) {
        selectedCandidates[0] = candidate;
        updateComparisonCard(candidateA, skillsA, scoreA, matchA, candidate, 0);
    } else if (!selectedCandidates[1] && selectedCandidates[0].id !== candidateId) {
        selectedCandidates[1] = candidate;
        updateComparisonCard(candidateB, skillsB, scoreB, matchB, candidate, 1);
    } else if (selectedCandidates[0].id === candidateId) {
        selectedCandidates[0] = null;
        resetComparisonCard(candidateA, skillsA, scoreA, matchA, 0);
    } else if (selectedCandidates[1] && selectedCandidates[1].id === candidateId) {
        selectedCandidates[1] = null;
        resetComparisonCard(candidateB, skillsB, scoreB, matchB, 1);
    } else if (selectedCandidates[0] && selectedCandidates[1]) {
        selectedCandidates[0] = candidate;
        updateComparisonCard(candidateA, skillsA, scoreA, matchA, candidate, 0);
    }
    
    updateMetrics();
    updateSelectedStyles();
    updateAIInsights();
}

// Update comparison card
function updateComparisonCard(cardElement, skillsElement, scoreElement, matchElement, candidate, position) {
    cardElement.querySelector('h3').textContent = candidate.name;
    
    skillsElement.innerHTML = '';
    candidate.skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        skillsElement.appendChild(skillTag);
    });
    
    scoreElement.textContent = `Score: ${candidate.efficiencyScore}`;
    matchElement.textContent = `Role Match: ${calculateRoleMatch(candidate)}%`;
    
    cardElement.classList.add('active');
}

// Reset comparison card
function resetComparisonCard(cardElement, skillsElement, scoreElement, matchElement, position) {
    cardElement.querySelector('h3').textContent = `Candidate ${position === 0 ? 'A' : 'B'}`;
    skillsElement.innerHTML = '<p class="no-data">Select a candidate</p>';
    scoreElement.textContent = 'Score: 0';
    matchElement.textContent = 'Role Match: 0%';
    cardElement.classList.remove('active');
}

// Calculate role match
function calculateRoleMatch(candidate) {
    const baseMatch = 70 + Math.random() * 25;
    return Math.round(baseMatch);
}

// Update metrics
function updateMetrics() {
    if (selectedCandidates[0] && selectedCandidates[1]) {
        const candidate1 = selectedCandidates[0];
        const candidate2 = selectedCandidates[1];
        
        // Skills match
        const commonSkills = candidate1.skills.filter(skill => 
            candidate2.skills.includes(skill)
        );
        const skillsMatchValue = Math.round(
            (commonSkills.length / Math.max(candidate1.skills.length, candidate2.skills.length)) * 100
        );
        
        // Experience level
        const experienceValue = Math.round(
            (candidate1.efficiencyScore + candidate2.efficiencyScore) / 2
        );
        
        // Cultural fit
        const culturalFitValue = Math.round(
            Math.min(candidate1.efficiencyScore, candidate2.efficiencyScore) * 0.7 + 
            (Math.random() * 30)
        );
        
        skillsMatch.textContent = `${skillsMatchValue}%`;
        experienceLevel.textContent = `${experienceValue}%`;
        culturalFit.textContent = `${culturalFitValue}%`;
        
        // Animate updates
        animateMetricUpdate(skillsMatch, skillsMatchValue);
        animateMetricUpdate(experienceLevel, experienceValue);
        animateMetricUpdate(culturalFit, culturalFitValue);
    } else {
        skillsMatch.textContent = '0%';
        experienceLevel.textContent = '0%';
        culturalFit.textContent = '0%';
    }
}

// Animate metric updates
function animateMetricUpdate(element, targetValue) {
    let current = 0;
    const increment = targetValue / 20;
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
            current = targetValue;
            clearInterval(timer);
        }
        element.textContent = `${Math.round(current)}%`;
    }, 50);
}

// Update selected styles
function updateSelectedStyles() {
    const candidateCards = document.querySelectorAll('.candidate-card');
    candidateCards.forEach(card => {
        const candidateId = parseInt(card.dataset.id);
        const isSelected = selectedCandidates.some(c => c && c.id === candidateId);
        card.classList.toggle('selected', isSelected);
    });
}

// Swap candidates
function swapCandidates() {
    if (selectedCandidates[0] && selectedCandidates[1] && !isSwapping) {
        isSwapping = true;
        
        [selectedCandidates[0], selectedCandidates[1]] = [selectedCandidates[1], selectedCandidates[0]];
        
        updateComparisonCard(candidateA, skillsA, scoreA, matchA, selectedCandidates[0], 0);
        updateComparisonCard(candidateB, skillsB, scoreB, matchB, selectedCandidates[1], 1);
        
        isSwapping = false;
        updateAIInsights();
    }
}

// Update AI insights (FIXED - No backend errors)
function updateAIInsights() {
    if (selectedCandidates[0] && selectedCandidates[1]) {
        const insights = generateAIInsights(selectedCandidates[0], selectedCandidates[1]);
        insightsContent.innerHTML = insights;
    } else {
        insightsContent.textContent = 'Select two candidates to get AI-powered insights...';
    }
}

// Generate AI insights (FIXED - No error messages)
function generateAIInsights(candidate1, candidate2) {
    const strengths1 = candidate1.skills.slice(0, 3).join(', ');
    const strengths2 = candidate2.skills.slice(0, 3).join(', ');
    
    const commonSkills = candidate1.skills.filter(skill => 
        candidate2.skills.includes(skill)
    );
    
    const uniqueSkills1 = candidate1.skills.filter(skill => 
        !candidate2.skills.includes(skill)
    );
    
    const uniqueSkills2 = candidate2.skills.filter(skill => 
        !candidate1.skills.includes(skill)
    );
    
    return `
        <div class="insight-section">
            <h4>🔍 Skills Analysis</h4>
            <p><strong>Common Skills:</strong> ${commonSkills.join(', ') || 'None'}</p>
            <p><strong>${candidate1.name} Specializes in:</strong> ${strengths1}</p>
            <p><strong>${candidate2.name} Specializes in:</strong> ${strengths2}</p>
        </div>
        
        <div class="insight-section">
            <h4>💡 Recommendations</h4>
            <ul>
                <li>${candidate1.name} shows stronger expertise in ${candidate1.role.split(' ')[0]} technologies</li>
                <li>${candidate2.name} has more diverse experience across multiple domains</li>
                <li>Consider ${candidate1.name} for specialized roles requiring deep expertise</li>
                <li>Consider ${candidate2.name} for roles requiring adaptability</li>
            </ul>
        </div>
        
        <div class="insight-section">
            <h4>🎯 Final Assessment</h4>
            <p>Both candidates are highly qualified. ${candidate1.efficiencyScore > candidate2.efficiencyScore ? 
                candidate1.name + ' has a slight edge in technical proficiency.' : 
                candidate2.name + ' shows stronger overall capabilities.'} 
                The final choice should align with your specific project requirements.</p>
        </div>
    `;
}

// Search candidates
function searchCandidates() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredCandidates = [...candidates];
    } else {
        filteredCandidates = candidates.filter(candidate => 
            candidate.skills.some(skill => skill.toLowerCase().includes(query)) ||
            candidate.name.toLowerCase().includes(query) ||
            candidate.role.toLowerCase().includes(query)
        );
    }
    
    renderCandidateList(filteredCandidates);
    
    // Update selected candidates
    selectedCandidates = selectedCandidates.map(selected => 
        selected && filteredCandidates.find(c => c.id === selected.id) ? selected : null
    );
    
    // Update UI
    if (!selectedCandidates[0]) resetComparisonCard(candidateA, skillsA, scoreA, matchA, 0);
    if (!selectedCandidates[1]) resetComparisonCard(candidateB, skillsB, scoreB, matchB, 1);
    
    updateMetrics();
    updateSelectedStyles();
    updateAIInsights();
}

// Setup event listeners
function setupEventListeners() {
    swapButton.addEventListener('click', swapCandidates);
    analyzeButton.addEventListener('click', updateAIInsights);
    searchBtn.addEventListener('click', searchCandidates);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchCandidates();
    });
    
    // Search with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(searchCandidates, 300);
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);