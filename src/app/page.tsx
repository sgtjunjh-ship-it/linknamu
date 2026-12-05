import Image from "next/image";
import LinkCard from "@/components/LinkCard";

// 더미 데이터: 나중에 진짜 내용으로 교체
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  photo: "https://placehold.co/150x150/orange/white",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com/blog" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-12">
      <Image
        src={profile.photo}
        alt={`${profile.name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized
        className="h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-4 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-neutral-500 dark:text-neutral-400">{profile.bio}</p>

      <ul className="mt-8 flex w-full flex-col gap-6">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
