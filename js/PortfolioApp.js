
export class PortfolioApp {
    constructor(collection, renderer, searchInput, tagSelect, resetButton) {
        this.collection = collection;
        this.renderer = renderer;
        this.searchInput = searchInput;
        this.tagSelect = tagSelect;
        this.resetButton = resetButton;
    }

    // 태그 선택 목록 생성
    initializeTags() {
        const tags = this.collection.getAllTags();

        tags.forEach(tag => {
            const option = document.createElement("option");
            option.value = tag;
            option.textContent = tag;

            this.tagSelect.appendChild(option);
        });
    }

    // 이벤트 연결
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
    }

    // 검색 및 필터 결과 갱신
    updateProjects() {
        const keyword = this.searchInput.value;
        const tag = this.tagSelect.value;

        const filteredProjects = this.collection.getFiltered(
            keyword,
            tag
        );

        this.renderer.render(filteredProjects);
    }

    // 앱 시작
    start() {
        this.initializeTags();
        this.initializeEvents();
        this.updateProjects();
    }
}
