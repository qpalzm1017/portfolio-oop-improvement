
import { Project } from "./Project.js";

export class ProjectCollection {
    constructor(projects = []) {
        this.projects = [];

        projects.forEach(project => {
            this.addProject(project);
        });
    }

    // 프로젝트 추가
    addProject(project) {
        if (!(project instanceof Project)) {
            throw new Error("Project 객체만 추가할 수 있습니다.");
        }

        const duplicated = this.projects.some(
            item => item.id === project.id
        );

        if (duplicated) {
            throw new Error("이미 존재하는 프로젝트입니다.");
        }

        this.projects.push(project);
    }

    // 전체 프로젝트 가져오기
    getAll() {
        return [...this.projects];
    }

    // 검색과 태그 필터를 함께 적용
    getFiltered(keyword = "", tag = "") {
        return this.projects.filter(project => {
            const matchesSearch =
                keyword.trim() === "" ||
                project.matchesKeyword(keyword.trim());

            const matchesTag = project.hasTag(tag);

            return matchesSearch && matchesTag;
        });
    }

    // 모든 기술 태그 가져오기
    getAllTags() {
        const tags = this.projects.flatMap(project => project.tags);

        return [...new Set(tags)];
    }
}
