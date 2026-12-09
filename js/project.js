
export class Project {
    constructor(id, title, category, description, tags, link) {
        // 필수 정보 검사
        if (!title || title.trim() === "") {
            throw new Error("프로젝트 제목은 비어 있을 수 없습니다.");
        }

        if (!description || description.trim() === "") {
            throw new Error("프로젝트 설명은 비어 있을 수 없습니다.");
        }

        if (!Array.isArray(tags)) {
            throw new Error("기술 태그는 배열이어야 합니다.");
        }

        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.tags = [...tags];
        this.link = link;
    }

    // 검색어가 프로젝트 정보에 포함되어 있는지 확인
    matchesKeyword(keyword) {
        const word = keyword.toLowerCase();

        return (
            this.title.toLowerCase().includes(word) ||
            this.description.toLowerCase().includes(word) ||
            this.category.toLowerCase().includes(word) ||
            this.tags.some(tag => tag.toLowerCase().includes(word))
        );
    }

    // 선택한 기술 태그를 가지고 있는지 확인
    hasTag(tag) {
        if (tag === "") {
            return true;
        }

        return this.tags.includes(tag);
    }
}
