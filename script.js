
/* =========================
   Ruby Personal Portfolio
   JavaScript
========================= */

// Skills
const skills = [
    "HTML / CSS",
    "Java",
    "SQL",
    "Python",
    "專案管理",
    "活動企劃",
    "攝影與影像編輯",
    "跨部門溝通協調"
];

const skillList = document.getElementById("skill-list");

skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.textContent = skill;
    skillList.appendChild(tag);
});


// Experience Timeline
const experiences = [
    {
        period: "高中時期",
        title: "高中學習與活動參與",
        description: "累積課堂作品製作、團隊合作與溝通經驗。"
    },
    {
        period: "大學期間",
        title: "輔仁大學醫療資訊學系",
        description: "學習程式設計、資料庫、醫療資訊系統與網頁開發。"
    },
    {
        period: "大學期間",
        title: "親善大使團公關幹部",
        description: "負責社群經營、活動宣傳與對外溝通協調。"
    },
    {
        period: "2026",
        title: "桃園醫院資訊室實習",
        description: "參與系統開發、資料整理、跨部門協調及醫療展專案執行。"
    }
];

const timeline = document.getElementById("timeline");

experiences.forEach(item => {
    const div = document.createElement("div");
    div.className = "timeline-item";

    div.innerHTML = `
        <small>${item.period}</small>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    `;

    timeline.appendChild(div);
});


// Projects Portfolio
const projects = [
    {
        title: "Cold Food Diet Web System",
        category: "Web Development",
        description: "飲食管理網站，結合網頁前端設計與資料管理功能。",
        role: "負責網站功能規劃與程式開發。"
    },
    {
        title: "感染管制公告系統",
        category: "System Development",
        description: "將 Classic ASP 系統轉換為 ASP.NET Web Forms C#。",
        role: "參與系統轉換、程式修改及原有功能維護。"
    },
    {
        title: "2026 醫療科技展",
        category: "Project Management",
        description: "參與機器人展示主題規劃及醫療展跨單位協調。",
        role: "負責展區規劃、廠商聯繫、資料彙整與進度追蹤。"
    }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
        <small>${project.category}</small>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p><strong>My Role:</strong> ${project.role}</p>
    `;

    projectList.appendChild(card);
});


// Navigation smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', event => {
        const target = document.querySelector(
            link.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
