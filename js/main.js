
import { projects } from "./projects.js";
import { ProjectRenderer } from "./ProjectRenderer.js";
import { PortfolioApp } from "./PortfolioApp.js";

const projectGrid = document.querySelector("#project-grid");
const searchInput = document.querySelector("#project-search");
const tagSelect = document.querySelector("#project-tag-filter");
const resetButton = document.querySelector("#project-reset");

const languageSelect = document.querySelector("#project-language");
const displaySelect = document.querySelector("#project-display");

const renderer = new ProjectRenderer(projectGrid);

const app = new PortfolioApp(
    projects,
    renderer,
    searchInput,
    tagSelect,
    resetButton,
    languageSelect,
    displaySelect
);

app.start();
