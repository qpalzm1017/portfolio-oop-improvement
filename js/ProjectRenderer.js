
export class ProjectRenderer {
    constructor(container) {
        this.container = container;
    }

    // 프로젝트 목록을 화면에 표시
    render(projects) {
        this.container.innerHTML = "";

        if (projects.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "project-empty";
            emptyMessage.textContent = "검색 결과가 없습니다.";

            this.container.appendChild(emptyMessage);
            return;
        }

        projects.forEach(project => {
            const card = this.createCard(project);
            this.container.appendChild(card);
        });
    }

    // 프로젝트 카드 하나 생성
    createCard(project) {
        const card = document.createElement("article");
        card.className = "project-card";

        const info = document.createElement("div");
        info.className = "project-info";

        const category = document.createElement("span");
        category.className = "project-category";
        category.textContent = project.category;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const tagContainer = document.createElement("div");
        tagContainer.className = "project-tech";

        project.tags.forEach(tag => {
            const tagElement = document.createElement("span");
            tagElement.className = "tech-tag";
            tagElement.textContent = tag;
            tagContainer.appendChild(tagElement);
        });

        const link = document.createElement("a");
        link.href = project.link;
        link.textContent = "View Project →";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        info.append(
            category,
            title,
            description,
            tagContainer,
            link
        );

        card.appendChild(info);

        return card;
    }
}
