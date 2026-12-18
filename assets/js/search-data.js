// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-paper-blockwise-missingness-meets-ai-arxiv-just-won-the-asa-biometrics-early-career-paper-award",
          title: 'Our paper Blockwise Missingness meets AI [ArXiv] just won the ASA Biometrics Early...',
          description: "",
          section: "News",},{id: "news-new-preprint-available-sparse-group-principal-component-analysis-arxiv-this-work-proposes-an-efficient-iterative-algorithm-with-double-thresholding-steps-to-estimate-principal-components-where-data-is-collected-from-multi-view-especially-multi-cell-type-in-gene-expression-data",
          title: 'New Preprint Available: sparse group principal component analysis [Arxiv]. This work proposes an...',
          description: "",
          section: "News",},{id: "news-our-paper-representation-retrieval-learning-for-heterogeneous-data-integration-arxiv-is-accepted-in-journal-of-the-american-statistical-association-we-propose-a-sparse-dictionary-learning-type-method-for-multi-task-learning-incorporating-blockwise-missing-covariates-our-main-finding-is-that-the-generalization-error-is-governed-by-the-sum-of-square-root-of-integrativeness-of-each-representer-in-the-dictionary-a-selective-integration-penalty-is-proposed-to-encourage-integrativeness-of-representers-to-improve-prediction-performance",
          title: 'Our paper representation retrieval learning for heterogeneous data integration [Arxiv] is accepted in...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},];
