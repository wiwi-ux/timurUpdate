import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const SocialLink = ({ href, icon: Icon }: { href: string; icon: React.ElementType }) => (
  <Link href={href} target="_blank" rel="nofollow" className="text-primary-foreground/80 hover:text-primary-foreground">
    <Icon className="h-5 w-5" />
  </Link>
);

export function Footer() {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-3">
             {logoImage && <Image src={logoImage.imageUrl} alt="Logo" width={40} height={40} data-ai-hint={logoImage.imageHint} />}
            <h2 className="font-headline text-xl font-bold uppercase">
              Pemerintah Kabupaten Seram Bagian Timur
            </h2>
          </div>
          <div className="text-sm text-primary-foreground/80">
            <p>KOTA BULA. Kabupaten SERAM BAGIAN TIMUR, Provinsi: MALUKU</p>
            <p>No. Telp: - | Email : sbtdiskominfo24@gmail.com</p>
          </div>
          <div className="flex space-x-4">
            <SocialLink href="https://www.facebook.com/share/19b4TwNW5f/" icon={Facebook} />
            <SocialLink href="https://www.instagram.com/dinaskominfosbt?igsh=MTZwaWc5NTVhYzlvcw==" icon={Instagram} />
            <SocialLink href="https://x.com" icon={Twitter} />
            <SocialLink href="https://youtube.com" icon={Youtube} />
          </div>
        </div>
        <hr className="my-6 border-primary-foreground/20" />
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} - PEMERINTAH KABUPATEN SERAM BAGIAN TIMUR</p>
          <p>
            Dikembangkan Oleh{' '}
            <a href="#" className="font-semibold hover:text-primary-foreground">
              DISKOMINFO-SBT
            </a>
          </p>
        </div>
      </div>
      <a href="#" className="fixed bottom-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-110">
        <ArrowUp className="h-5 w-5" />
        <span className="sr-only">Back to top</span>
      </a>
    </footer>
  );
}
