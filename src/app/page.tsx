import Image from "next/image";
import LinkCard from "@/components/LinkCard";

// 더미 데이터: 나중에 진짜 내용으로 교체
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  photo: "https://placehold.co/150x150/orange/white",
};

const links = [
  { title: "🐙 깃허브", url: "https://github.com/[내 아이디]" },
  { title: "✍ 블로그", url: "https://[내 블로그 주소]" },
  { title: "📬 이메일", url: "mailto:[내 이메일]" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-8 py-16 sm:py-24">
      <Image
        src={profile.photo}
        alt={`${profile.name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized
        className="h-32 w-32 rounded-full border-4 border-white/80 object-cover shadow-[0_12px_32px_rgba(190,120,80,0.28)] ring-1 ring-black/5 sm:h-36 sm:w-36"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 max-w-xs text-balance text-center text-[15px] leading-relaxed text-[var(--muted)]">
        {profile.bio}
      </p>

      <ul className="mt-12 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
