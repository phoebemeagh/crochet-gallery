from schemas import Work


def get_filtered_projects(projects: Work, selected_tags: list):
    matching_projects = []
    for project in projects:
        if set(selected_tags).issubset(
            project.tags
        ):  # If the project contains a subset of the selected tags
            matching_projects.append(project)  # Append project to the matching projects
    return matching_projects
