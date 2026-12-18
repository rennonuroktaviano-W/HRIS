import { Search } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { PageHeader } from "@/components/page-header";

const threads = [
  {
    name: "HR Department",
    message: "Untuk pengajuan cuti, bisa...",
    time: "09:24",
    unread: 2,
  },
  {
    name: "IT Support",
    message: "Siap, akan kami bantu.",
    time: "Kemarin",
    unread: 0,
  },
  {
    name: "Management",
    message: "Rapat divisi besok jam 10.",
    time: "Kemarin",
    unread: 0,
  },
  {
    name: "General",
    message: "Pengumuman terbaru...",
    time: "Sen, 15 Des",
    unread: 0,
  },
];

export default function ChatPage() {
  return (
    <>
      <PageHeader
        title="HR Chat"
        right={
          <button
            type="button"
            aria-label="Cari percakapan"
            className="text-ink transition-colors hover:text-brand"
          >
            <Search className="h-5 w-5" />
          </button>
        }
      />

      <div className="flex-1 animate-fade-up px-3 pb-6">
        <ul className="space-y-1">
          {threads.map((thread) => (
            <li
              key={thread.name}
              className="flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-brand-soft/60 active:scale-[0.99]"
            >
              <Avatar name={thread.name} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{thread.name}</p>
                <p className="truncate text-xs text-muted">{thread.message}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] text-muted">{thread.time}</span>
                {thread.unread > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                    {thread.unread}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
