import { PostModel } from "@/models/post-model";
import { readFile } from "fs/promises";
import { resolve } from "path";
import { PostRepository } from "./post-repository";

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_PATH = resolve(
  ROOT_DIR,
  "src",
  "db",
  "seeds",
  "posts.json",
);

export class JsonPostRepository implements PostRepository {
  private async readFromDisk() {
    const jsonContent = await readFile(JSON_POSTS_FILE_PATH, {
      encoding: "utf-8",
    });
    const { posts } = JSON.parse(jsonContent) as { posts: PostModel[] };

    return posts;
  }

  async findAllPublic(): Promise<PostModel[]> {
    const posts = await this.readFromDisk();

    return posts.filter((post) => post.published);
  }

  async findById(postId: string): Promise<PostModel> {
    const posts = await this.readFromDisk();
    const foundPost = posts.find((post) => post.id === postId);

    if (!foundPost) throw new Error("Post not found");

    return foundPost;
  }

  async findBySlug(slug: string): Promise<PostModel> {
    const posts = await this.readFromDisk();
    const foundPost = posts.find((post) => post.slug === slug);

    if (!foundPost) throw new Error("Post not found");

    return foundPost;
  }
}

export const postRepository = new JsonPostRepository();
