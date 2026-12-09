
import { Project } from "./Project.js";
import { ProjectCollection } from "./ProjectCollection.js";

const project1 = new Project(
    1,
    "외대탈출 (HUFS Escape)",
    "Game",
    "Python과 Pygame을 활용하여 제작한 외대 캠퍼스 탈출 게임입니다.",
    ["Python", "Pygame", "Game"],
    "https://github.com/qpalzm1017/hufs_escape"
);

project1.translations = {
    ko: {
        title: "외대탈출 (HUFS Escape)",
        description: "Python과 Pygame을 활용하여 제작한 외대 캠퍼스 탈출 게임입니다."
    },
    en: {
        title: "HUFS Escape",
        description: "A campus escape game developed using Python and Pygame."
    }
};

const project2 = new Project(
    2,
    "Search Engine",
    "Backend",
    "Python FastAPI와 SQLite를 활용하여 구현한 검색엔진 프로젝트입니다.",
    ["Python", "FastAPI", "SQLite", "Backend"],
    "https://github.com/qpalzm1017"
);

project2.translations = {
    ko: {
        title: "검색 엔진",
        description: "Python FastAPI와 SQLite를 활용하여 구현한 검색엔진 프로젝트입니다."
    },
    en: {
        title: "Search Engine",
        description: "A search engine project built with Python FastAPI and SQLite."
    }
};

export const projects = new ProjectCollection([
    project1,
    project2
]);
