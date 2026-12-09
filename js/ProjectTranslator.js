
export class ProjectTranslator {
    constructor(language = "ko") {
        this.language = language;
    }

    setLanguage(language) {
        if (language !== "ko" && language !== "en") {
            throw new Error("지원하지 않는 언어입니다.");
        }

        this.language = language;
    }

    translate(project) {
        const translation = project.translations[this.language];

        if (!translation) {
            throw new Error("번역 정보가 존재하지 않습니다.");
        }

        return {
            title: translation.title,
            description: translation.description
        };
    }
}
