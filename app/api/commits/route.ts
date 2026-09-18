import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { owner, repo } = await request.json();

    if (!owner || !repo) {
      return NextResponse.json({ error: 'Owner and repo are required' }, { status: 400 });
    }

    const headers: HeadersInit = {
      'User-Agent': 'AI-Git-Visualizer-App',
    };
    
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    // 1. Fetch recent commits from GitHub API
    const ghResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=20`, {
      headers,
    });

    if (!ghResponse.ok) {
      throw new Error(`GitHub API error: rate limit exceeded or repo not found`);
    }

    const commitsData = await ghResponse.json();
    
    // Extract commit messages and authors
    const commitMessages = commitsData.map((c: any) => `- ${c.commit.message} (by ${c.commit.author.name})`).join('\n');

    // 2. Use Gemini to structure these commits into clean release notes
    const prompt = `You are a professional release manager. Here is a list of recent git commit messages from a software project:\n\n${commitMessages}\n\nGroup these changes logically into sections like "🚀 New Features", "🐛 Bug Fixes", and "🔧 Maintenance / Refactoring". Write clean, professional release notes.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    return NextResponse.json({ releaseNotes: response.text });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}