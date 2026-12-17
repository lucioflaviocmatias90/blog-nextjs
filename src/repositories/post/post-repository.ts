import { PostModel } from "@/models/post-model";

export interface PostRepository {
  findAllPublic(): Promise<PostModel[]>;
  findById(postId: string): Promise<PostModel>;
  findBySlug(slug: string): Promise<PostModel>;
}
