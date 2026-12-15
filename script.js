
/* =================================
   Ruby Personal Portfolio
================================= */

// 1. Skills
const skills = [
    "HTML / CSS",
    "Java",
    "Python",
    "SQL",
    "C# / ASP.NET",
    "專案管理",
    "活動企劃",
    "攝影",
    "影片剪輯",
    "溝通協調"
];

const skillList = document.getElementById("skill-list");

skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.textContent = skill;
    skillList.appendChild(tag);
});


// 2. Experience
const experiences = [
    {
        period: "2019 - 2022",
        title: "蘭陽女中｜童軍團副社長",
        description: "高中期間積極參與童軍活動，擔任童軍團副社長，協助規劃及籌辦約50人參與的童軍露營活動。曾參與第12次全國女童軍大露營、宜蘭縣社區童軍大露營並擔任活動關卡主理人，負責關卡流程規劃、活動規則說明、現場引導及參與者互動，確保活動順利進行。參與女童軍女基訓，目前持續擔任童軍服務員。"
    },
    {
        period: "大學期間",
        title: "輔仁大學｜IDEA 社團社員",
        description: "積極參與社團活動，經常擔任活動攝影師，負責活動影像紀錄、現場拍攝及照片整理。透過多元活動的實務拍攝經驗，累積攝影作品，持續精進攝影技巧、構圖美感與現場觀察能力。

此外，藉由參與社團活動及與不同國籍人士交流，接觸多元文化背景，增進對各國文化的認識與理解，同時培養跨文化溝通、語言表達及人際互動能力，拓展國際視野。"
    },
    {
        period: "大學期間",
        title: "輔仁大學｜親善大使團公關長",
        description: "負責團隊公關事務、社群經營、活動宣傳及對外聯繫，參與校園活動接待與導覽，累積公共關係、活動企劃及團隊協調經驗。"
    },
    {
        period: "2025.01 - 2025.02",
        title: "斯科特運動團隊｜活動隊輔",
        description: "協助學員管理、課程秩序維護及活動行政工作，包含保險、簽到退及餐點安排等事項。"
    },
    {
        period: "2025.06 - 2025.09",
        title: "輔仁大學職輔組｜電訪員",
        description: "負責電話聯繫及相關資料蒐集，訓練溝通表達能力與工作效率。"
    },
    {
        period: "2025.07 - 2025.08",
        title: "斯科特運動團隊｜活動隊輔",
        description: "負責學員管理、活動行政、保險及簽到退作業，同時參與運動攝影、錄影及短影音剪輯。"
    },
    {
        period: "2025.09 - 2025.12",
        title: "佳欣診所｜診所助理",
        description: "協助櫃檯掛號、病患引導及跟診工作，熟悉診所行政流程與基本醫療服務。"
    },
    {
        period: "2026.07 - 至今",
        title: "衛生福利部桃園醫院｜資訊室實習生",
        description: "參與醫療資訊系統開發與維護、Classic ASP轉換ASP.NET Web Forms C#、HIS資料整合，以及醫療科技展規劃與跨單位協調。"
    }
];

const timeline = document.getElementById("timeline");

experiences.forEach(item => {
    const div = document.createElement("div");
    div.className = "timeline-item";

    const date = document.createElement("small");
    date.textContent = item.period;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    div.append(date, title, description);
    timeline.appendChild(div);
});


// 3. Projects
const projects = [
    {
        title: "Cold Food Diet Web System",
        category: "Web Development",
        description: "飲食管理網站專案，結合網頁設計與資料管理功能。",
        role: "參與網站規劃與前端程式開發。"
    },
    {
        title: "感染管制公告系統",
        category: "System Development",
        description: "將既有 Classic ASP 系統轉換為 ASP.NET Web Forms C#。",
        role: "參與系統轉換、程式修改與功能維護。"
    },
    {
        title: "2026 醫療科技展",
        category: "Project Coordination",
        description: "參與醫療科技展機器人展示主題規劃及展區執行。",
        role: "負責資料彙整、廠商聯繫、跨單位溝通及進度追蹤。"
    }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    const category = document.createElement("small");
    category.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const role = document.createElement("p");
    role.textContent = "My Role: " + project.role;

    card.append(category, title, description, role);
    projectList.appendChild(card);
});


// 4. Hobbies
const hobbies = [
    {
        title: "Photography",
        description: "喜歡透過攝影記錄生活、人物與活動，探索不同的構圖及影像風格。"
    },
    {
        title: "Video Editing",
        description: "喜歡影片剪輯與短影音創作，將影像素材轉化為具有故事性的內容。"
    },
    {
        title: "Running",
        description: "透過跑步培養運動習慣，享受戶外活動及挑戰自我的過程。"
    }
];

const hobbyList = document.getElementById("hobby-list");

hobbies.forEach(hobby => {
    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = hobby.title;

    const description = document.createElement("p");
    description.textContent = hobby.description;

    card.append(title, description);
    hobbyList.appendChild(card);
});


// 5. Smooth Scrolling
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
