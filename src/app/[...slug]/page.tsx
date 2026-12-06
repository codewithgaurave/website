import React from 'react';
import { Metadata } from 'next';
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import DynamicSectionRenderer from '@/components/cms/DynamicSectionRenderer';
import SeoLandingView from '@/components/seo/SeoLandingView';
import { getApiBaseUrl } from '@/lib/apiConfig';
import { getSeoPageBySlug } from '@/lib/seoPagesData';

export const dynamic = 'force-dynamic';

interface DynamicPageProps {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ preview?: string }>;
}

async function fetchCmsPage(slugPath: string, preview: boolean) {
  const apiBase = getApiBaseUrl();
  const cleanSlug = encodeURIComponent(slugPath);
  const url = `${apiBase}/api/web-pages/public/${cleanSlug}${preview ? '?preview=true' : ''}`;
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params, searchParams }: DynamicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { preview } = await searchParams;
  const slugPath = (slug || []).join('/');
  const data = await fetchCmsPage(slugPath, preview === 'true');
  const page = data?.page;

  if (!page) {
    const seoFallback = getSeoPageBySlug(slugPath);
    if (seoFallback) {
      return {
        title: seoFallback.title,
        description: seoFallback.description,
        robots: { index: true, follow: true },
        alternates: { canonical: `https://www.zomocook.com/${seoFallback.slug}/` },
      };
    }
    return { title: 'ZomoCook' };
  }

  const seo = page.seo || {};
  return {
    title: seo.metaTitle || `${page.title} | ZomoCook`,
    description: seo.metaDescription || '',
    keywords: Array.isArray(seo.keywords) ? seo.keywords : undefined,
    robots: {
      index: seo.indexPage !== false,
      follow: seo.followLinks !== false
    },
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined
  };
}

export default async function DynamicCmsPage({ params, searchParams }: DynamicPageProps) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const slugPath = (slug || []).join('/');

  const data = await fetchCmsPage(slugPath, preview === 'true');

  if (data?.redirect?.toUrl) {
    const target = data.redirect.toUrl.startsWith('/') || data.redirect.toUrl.startsWith('http')
      ? data.redirect.toUrl
      : `/${data.redirect.toUrl}`;
    if (Number(data.redirect.code) === 308 || Number(data.redirect.code) === 301) {
      permanentRedirect(target);
    }
    redirect(target);
  }

  if (!data?.success || !data?.page) {
    const seoFallback = getSeoPageBySlug(slugPath);
    if (seoFallback) {
      return <SeoLandingView page={seoFallback} />;
    }
    notFound();
  }

  const page = data.page;

  return (
    <main className="min-h-screen bg-white">
      {preview === 'true' && page.status !== 'Published' && (
        <div className="bg-amber-500 text-white text-center text-xs font-extrabold py-1.5 px-4">
          DRAFT PREVIEW MODE — This page is not published yet.
        </div>
      )}
      <DynamicSectionRenderer
        sections={page.sections || []}
        isFullWidth={Boolean(page.isFullWidth)}
      />
    </main>
  );
}
