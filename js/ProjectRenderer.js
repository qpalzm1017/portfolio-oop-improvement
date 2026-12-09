
export class ProjectRenderer {
    constructor(container) {
        this.container = container;
        this.displayMode = "card";
    }

setDisplayMode(mode) {
    if (mode !== "card" && mode !== "list") {
        throw new Error("지원하지 않는 표시 방식입니다.");
    }

    this.displayMode = mode;

    this.container.classList.toggle(
        "project-list",
        mode === "list"
    );
}

    render(projects, translator) {
        this.container.innerHTML = "";

        if (projects.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "project-empty";
            emptyMessage.textContent = "검색 결과가 없습니다.";

            this.container.appendChild(emptyMessage);
            return;
        }

        projects.forEach(project => {
            const card = this.createCard(project, translator);
            this.container.appendChild(card);
        });
    }

    createCard(project, translator) {
        const card = document.createElement("article");

        card.className = this.displayMode === "card"
            ? "project-card"
            : "project-card project-list-item";

        const translated = translator.translate(project);

        const info = document.createElement("div");
        info.className = "project-info";

        const category = document.createElement("span");
        category.className = "project-category";
        category.textContent = project.category;

        const title = document.createElement("h3");
        title.textContent = translated.title;

        const description = document.createElement("p");
        description.textContent = translated.description;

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
        link.textContent = translator.language === "ko"
            ? "프로젝트 보기 →"
            : "View Project →";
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
