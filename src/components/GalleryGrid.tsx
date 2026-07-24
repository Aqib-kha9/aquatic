"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { galleryItems, videoItems } from "@/data/gallery";
import { galleryImageMap, images } from "@/data/images";

const categoryColors: Record<string, string> = {
    Events: "from-rose-500 to-pink-600",
    Facilities: "from-sky-500 to-blue-600",
    Training: "from-emerald-500 to-teal-600",
    Projects: "from-amber-500 to-orange-600",
    Products: "from-violet-500 to-purple-600",
    Corporate: "from-sky-500 to-cyan-600",
    Tutorial: "from-emerald-500 to-green-600",
};

const thumbnailIcons: Record<string, string> = {
    workshop: "training",
    facility: "aquarium",
    training: "training",
    conference: "users",
    "bio-input": "bio",
    field: "leaf",
    pond: "wave",
    fish: "fish",
    shg: "users",
    exhibition: "aquarium",
    water: "wave",
    partners: "handshake",
    overview: "dashboard",
    "training-video": "training",
    setup: "aquarium",
    "bio-demo": "bio",
};

export default function GalleryGrid() {
    const [activeTab, setActiveTab] = useState<"photo" | "video">("photo");
    const [lightbox, setLightbox] = useState<string | null>(null);

    const items = activeTab === "photo" ? galleryItems : videoItems;

    return (
        <>
            {/* Tabs */}
            <div className="flex items-center justify-center gap-3 mb-12">
                <button
                    onClick={() => setActiveTab("photo")}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "photo"
                        ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-lg"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-sky-300"
                        }`}
                >
                    <Icon name="gallery" size={18} />
                    Photo Gallery
                </button>
                <button
                    onClick={() => setActiveTab("video")}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "video"
                        ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-lg"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-sky-300"
                        }`}
                >
                    <Icon name="play" size={18} />
                    Video Section
                </button>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => setLightbox(item.id)}
                        className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover cursor-pointer"
                    >
                        {/* Thumbnail */}
                        <div className="relative h-56 overflow-hidden">
                            <Image
                                src={galleryImageMap[item.thumbnail] || images.galleryWorkshop}
                                alt={item.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            {/* Play button for videos */}
                            {item.type === "video" && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-white/40 transition-all">
                                        <Icon name="play" size={28} className="text-white ml-1" />
                                    </div>
                                </div>
                            )}

                            {/* Category badge */}
                            <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white">
                                    {item.category}
                                </span>
                            </div>

                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                <p className="text-white text-sm font-medium">{item.description}</p>
                            </div>
                        </div>

                        {/* Title */}
                        <div className="p-4">
                            <h3 className="text-sm font-bold text-slate-800 group-hover:text-sky-600 transition-colors">{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    onClick={() => setLightbox(null)}
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in-up"
                >
                    <div className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        {(() => {
                            const item = items.find((i) => i.id === lightbox);
                            if (!item) return null;
                            return (
                                <>
                                    <div className="relative h-80 overflow-hidden">
                                        <Image
                                            src={galleryImageMap[item.thumbnail] || images.galleryWorkshop}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                        {item.type === "video" && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                                                    <Icon name="play" size={36} className="text-white ml-1" />
                                                </div>
                                            </div>
                                        )}
                                        <button
                                            onClick={() => setLightbox(null)}
                                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                                        >
                                            <Icon name="close" size={20} />
                                        </button>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700">{item.category}</span>
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 uppercase">{item.type}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                                        <p className="text-slate-500">{item.description}</p>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            )}
        </>
    );
}
