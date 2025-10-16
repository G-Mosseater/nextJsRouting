import React from "react";
import { notFound } from "next/navigation";
import ModalBackdrop from "@/components/ModalBackdrop";
import { getNewsItem } from "@/lib/news";

export default async function InterceptedImagePage({ params }) {
  const { slug: newsItemSlug } = await params;
  const newsItem = await getNewsItem(newsItemSlug);
  if (!newsItem) {
    notFound();
  }
  return (
    <>
      <h1>INTERCEPTED</h1>
      <ModalBackdrop />
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </div>
      </dialog>
    </>
  );
}
