import { User } from "@/types/user";

export const user: User = {
  name: "Gustavo Nascimento",
  username: "lin-kek",
  avatar:
    "https://ui-avatars.com/api/?name=Gustavo+Nascimento&background=2563eb&color=ffffff&bold=true&size=200",
  cover:
    "https://raw.githubusercontent.com/lin-kek/lin-kek/refs/heads/main/rosegarden.png",
  bio: "Fullstack engineer.",
  link: "https://github.com/lin-kek/",
  postCount: 248,
  followingCount: 182,
  followerCount: 12400,
  verified: true,
};

export const anotherUser: User = {
  name: "Mateus Prado",
  username: "mateusprado",
  avatar: "https://i.pravatar.cc/200?img=14",
  cover:
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
  bio: "Building SaaS products and talking too much about motion, copy and onboarding.",
  postCount: 94,
  followingCount: 90,
  followerCount: 3200,
};

export const users: User[] = [
  user,
  anotherUser,
  {
    name: "Camila Nunes",
    username: "camilanunes",
    avatar: "https://i.pravatar.cc/200?img=5",
    bio: "UI designer obsessed with contrast, grids and making interfaces feel lighter.",
    postCount: 315,
    followingCount: 210,
    followerCount: 18400,
    verified: true,
  },
  {
    name: "Ravi Costa",
    username: "ravicosta",
    avatar: "https://i.pravatar.cc/200?img=12",
    bio: "Shipping side projects at 6am and documenting every mistake.",
    postCount: 172,
    followingCount: 144,
    followerCount: 5400,
  },
  {
    name: "Bianca Leal",
    username: "bialeal",
    avatar: "https://i.pravatar.cc/200?img=47",
    bio: "Product researcher. Notes, screenshots and coffee-fueled synthesis.",
    postCount: 88,
    followingCount: 98,
    followerCount: 2700,
  },
];

export const recommendedUsers: User[] = users.filter(
  (profile) => profile.username !== user.username,
);
