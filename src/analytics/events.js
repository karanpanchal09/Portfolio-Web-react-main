
import pushToDataLayer from "./dataLayer";

// 1. Navigation click
export const trackNavigationClick = (item) => {
  pushToDataLayer({
    event: "navigation_click",
    navigation_item: item,
    navigation_location: "header",
  });
};

// 2. Resume download
export const trackResumeDownload = () => {
  pushToDataLayer({
    event: "resume_download",
    file_name: "Karan_Panchal_Resume.pdf",
    file_type: "pdf",
    button_location: "overview",
  });
};

// 3. Project live demo
export const trackProjectLiveDemo = (project) => {
  pushToDataLayer({
    event: "project_live_demo_click",
    project_name: project.name,
    project_id: project.id,
    project_tags: project.tags.map((tag) => tag.name).join(", "),
    project_category: project.category,
    button_location: "projects",
  });
};

// 4. Project GitHub
export const trackProjectGithub = (project) => {
  pushToDataLayer({
    event: "project_github_click",
    project_name: project.name,
    project_id: project.id,
    project_tags: project.tags.map((tag) => tag.name).join(", "),
    project_category: project.category,
    button_location: "projects",
  });
};

// 5. Contact form start
export const trackContactFormStart = () => {
  pushToDataLayer({
    event: "contact_form_start",
    form_id: "contact_form",
    form_location: "contact_section",
  });
};

// 6. Contact form submit
export const trackContactFormSubmit = () => {
  pushToDataLayer({
    event: "contact_form_submit",
    form_id: "contact_form",
    form_location: "contact_section",
    form_status: "success",
  });
};

// 7. Contact form error
export const trackContactFormError = (errorType) => {
  pushToDataLayer({
    event: "contact_form_error",
    form_id: "contact_form",
    error_type: errorType,
  });
};

// 8. Social links
export const trackSocialClick = (platform) => {
  pushToDataLayer({
    event: "social_link_click",
    social_platform: platform,
    link_location: "footer",
  });
};

// 9. Section visibility
export const trackSectionView = (section, position) => {
  pushToDataLayer({
    event: "section_view",
    section_name: section,
    section_position: position,
  });
};
