
import { ProjectTranslator } from "./ProjectTranslator.js";

export class PortfolioApp {
    constructor(collection, renderer, searchInput, tagSelect, resetButton, languageSelect, displaySelect) {
        this.collection = collection;
        this.renderer = renderer;
        this.searchInput = searchInput;
        this.tagSelect = tagSelect;
        this.resetButton = resetButton;
        this.languageSelect = languageSelect;
        this.displaySelect = displaySelect;

        this.translator = new ProjectTranslator("ko");
    }

    initializeTags() {
        const tags = this.collection.getAllTags();

        tags.forEach(tag => {
            const option = document.createElement("option");
            option.value = tag;
            option.textContent = tag;

            this.tagSelect.appendChild(option);
        });
    }

updateLanguage() {
    const isEnglish = this.translator.language === "en";

    this.searchInput.placeholder = isEnglish
        ? "Search projects or technologies..."
        : "프로젝트 이름 또는 기술 검색...";

    this.searchInput.setAttribute(
        "aria-label",
        isEnglish ? "Search projects" : "프로젝트 검색"
    );

    this.resetButton.textContent = isEnglish
        ? "Reset"
        : "초기화";

    this.updateProjects();
}

    initializeEvents() {
        this.searchInput.addEventListener("input", () => {
            this.updateProjects();
        });

        this.tagSelect.addEventListener("change", () => {
            this.updateProjects();
        });

        this.resetButton.addEventListener("click", () => {
            this.searchInput.value = "";
            this.tagSelect.value = "";
            this.updateProjects();
        });

this.languageSelect.addEventListener("change", () => {
    this.translator.setLanguage(this.languageSelect.value);
    this.updateLanguage();
});

        this.displaySelect.addEventListener("change", () => {
            this.renderer.setDisplayMode(this.displaySelect.value);
            this.updateProjects();
        });
    }

    updateProjects() {
        const keyword = this.searchInput.value;
        const tag = this.tagSelect.value;

        const filteredProjects = this.collection.getFiltered(
            keyword,
            tag
        );

        this.renderer.render(filteredProjects, this.translator);
    }

 start() {
    this.initializeTags();
    this.initializeEvents();
    this.updateLanguage();
}
}
