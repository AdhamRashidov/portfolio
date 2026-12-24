import type { GitHubRepo } from "@/types/types";

const username: string = import.meta.env.VITE_GITHUB_USERNAME;

export const TOP_REPOS_COUNT = 3;

export const fetchRepos = async (): Promise<GitHubRepo[]> => {
	const response = await fetch(
		`https://api.github.com/users/${username}/repos?sort=updated&per_page=${TOP_REPOS_COUNT}`
	);
	if (!response.ok) {
		throw new Error("GitHub ma'lumotlarini yuklashda xatolik yuz berdi");
	}

	return response.json();
};

export const fetchAllRepos = async (): Promise<GitHubRepo[]> => {
	const response = await fetch(
		`https://api.github.com/users/${username}/repos?sort=created&per_page=100`
	);
	if (!response.ok) throw new Error("Barcha repolarni yuklashda xato!");

	return response.json();
};