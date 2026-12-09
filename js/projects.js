
import { Project } from "./Project.js";
import { ProjectCollection } from "./ProjectCollection.js";

// 포트폴리오 프로젝트 데이터
const project1 = new Project(
    1,
    "외대탈출 (HUFS Escape)",
    "Game",
    "Python과 Pygame을 활용하여 제작한 외대 캠퍼스 탈출 게임입니다.",
    ["Python", "Pygame", "Game"],
    "https://github.com/qpalzm1017/hufs_escape"
);

const project2 = new Project(
    2,
    "Search Engine",
    "Backend",
    "Python FastAPI와 SQLite를 활용하여 구현한 검색엔진 프로젝트입니다.",
    ["Python", "FastAPI", "SQLite", "Backend"],
    "https://github.com/qpalzm1017"
);

// 프로젝트 목록 생성
export const projects = new ProjectCollection([
    project1,
    project2
]);
