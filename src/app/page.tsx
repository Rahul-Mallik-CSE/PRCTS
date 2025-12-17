/** @format */

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Trash2, Plus, X, Loader2 } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default function PostsManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", body: "", userId: 1 });

  // Fetch posts
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      setPosts(data.slice(0, 10)); // Limit to 10 posts for better UX
    } catch (error) {
      toast.error("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  // Create post
  const handleCreate = async () => {
    if (!formData.title || !formData.body) {
      toast.error("Title and body are required");
      return;
    }

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const newPost = await response.json();
      setPosts([{ ...newPost, id: Date.now() }, ...posts]);
      setFormData({ title: "", body: "", userId: 1 });
      setIsCreating(false);
      toast.success("Post created successfully");
    } catch (error) {
      toast.error("Failed to create post");
    }
  };

  // Update post
  const handleUpdate = async (id: number) => {
    if (!formData.title || !formData.body) {
      toast.error("Title and body are required");
      return;
    }

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const updatedPost = await response.json();
      setPosts(
        posts.map((post) => (post.id === id ? { ...updatedPost, id } : post))
      );
      setEditingId(null);
      setFormData({ title: "", body: "", userId: 1 });
      toast.success("Post updated successfully");
    } catch (error) {
      toast.error("Failed to update post");
    }
  };

  // Delete post
  const handleDelete = async (id: number) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
      });
      setPosts(posts.filter((post) => post.id !== id));
      toast.success("Post deleted successfully");
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  const startEdit = (post: Post) => {
    setEditingId(post.id);
    setFormData({ title: post.title, body: post.body, userId: post.userId });
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setFormData({ title: "", body: "", userId: 1 });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Create Button */}
      {!isCreating && !editingId && (
        <Button
          onClick={() => setIsCreating(true)}
          className="w-full sm:w-auto"
          size="lg"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Post
        </Button>
      )}

      {/* Create/Edit Form */}
      {(isCreating || editingId) && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">
              {editingId ? "Edit Post" : "Create New Post"}
            </CardTitle>
            <CardDescription>
              {editingId
                ? "Update the post details below"
                : "Fill in the details to create a new post"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-card-foreground">
                Title
              </Label>
              <Input
                id="title"
                placeholder="Enter post title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="bg-background border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="body" className="text-card-foreground">
                Body
              </Label>
              <Textarea
                id="body"
                placeholder="Enter post content"
                value={formData.body}
                onChange={(e) =>
                  setFormData({ ...formData, body: e.target.value })
                }
                rows={4}
                className="bg-background border-border text-foreground resize-none"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                onClick={() =>
                  editingId ? handleUpdate(editingId) : handleCreate()
                }
                className="flex-1 sm:flex-none"
              >
                {editingId ? "Update Post" : "Create Post"}
              </Button>
              <Button
                onClick={cancelEdit}
                variant="outline"
                className="flex-1 sm:flex-none bg-transparent"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Posts List */}
      <div className="grid gap-4">
        {posts.map((post) => (
          <Card
            key={post.id}
            className="border-border bg-card hover:bg-card/80 transition-colors"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-xl text-balance text-card-foreground line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Post ID: {post.id}
                  </CardDescription>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    onClick={() => startEdit(post)}
                    variant="outline"
                    size="icon"
                    className="h-9 w-9"
                  >
                    <Pencil className="w-4 h-4" />
                    <span className="sr-only">Edit post</span>
                  </Button>
                  <Button
                    onClick={() => handleDelete(post.id)}
                    variant="destructive"
                    size="icon"
                    className="h-9 w-9"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Delete post</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {post.body}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
