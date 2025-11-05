import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { infographics } from '@/lib/data';

export function SidebarContent() {
  return (
    <aside className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">INFOGRAFIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {infographics.map((info) => (
            <div key={info.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={info.imageUrl}
                  alt={info.title}
                  width={400}
                  height={400}
                  className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={info.imageHint}
                />
              </div>
              <p className="mt-2 text-center text-sm font-medium text-muted-foreground group-hover:text-primary">
                {info.title}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">KANTOR KAMI</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.96573981444!2d130.48603437391486!3d-3.103758140311427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d41a2a313430db3%3A0x9ac843ab251e9dcb!2sKantor%20Bupati%20Seram%20Bagian%20Timur!5e0!3m2!1sid!2sid!4v1749271023626!5m2!1sid!2sid"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
