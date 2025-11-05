'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { navigation, type NavItem } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import React from 'react';
import { CurrentTime } from '../current-time';
import { MobileNav } from './mobile-nav';
import { Search, ChevronDown } from 'lucide-react';

const Logo = () => {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src={logoImage?.imageUrl || ''}
        alt="Logo"
        width={50}
        height={50}
        className="h-12 w-auto"
        data-ai-hint={logoImage?.imageHint}
      />
    </Link>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';


const MainNav = () => {
  const renderNavItem = (item: NavItem) => {
    if (item.children) {
      return (
        <NavigationMenuItem key={item.title}>
          <NavigationMenuTrigger className="bg-transparent text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground focus:bg-primary/80 focus:text-primary-foreground data-[active]:bg-primary/80 data-[state=open]:bg-primary/80">
            {item.title}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[200px] gap-1 p-2">
              {item.children.map((child) => (
                <ListItem
                  key={child.title}
                  href={child.href}
                  title={child.title}
                  target={child.target}
                >
                  {child.children && (
                     <NavigationMenu sub>
                        <NavigationMenuList className="flex-col items-start">
                          <NavigationMenuItem>
                            <NavigationMenuTrigger className="w-full justify-between pr-2 hover:bg-accent/50">
                              {child.title}
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                              <ul className="w-[200px] gap-1 p-2">
                                {child.children.map((subChild) => (
                                   <ListItem
                                      key={subChild.title}
                                      href={subChild.href}
                                      title={subChild.title}
                                      target={subChild.target}
                                    />
                                ))}
                              </ul>
                            </NavigationMenuContent>
                          </NavigationMenuItem>
                        </NavigationMenuList>
                     </NavigationMenu>
                  )}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      );
    }
    return (
      <NavigationMenuItem key={item.title}>
        <Link href={item.href} legacyBehavior passHref>
          <NavigationMenuLink
            className={cn(navigationMenuTriggerStyle(), 'bg-transparent text-primary-foreground hover:bg-primary/80 focus:bg-primary/80')}
            target={item.target}
          >
            {item.title}
          </NavigationMenuLink>
        </Link>
      </NavigationMenuItem>
    );
  };
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList>
        {navigation.map(renderNavItem)}
      </NavigationMenuList>
    </NavigationMenu>
  );
};


export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="hidden flex-col md:flex">
            <span className="font-headline text-sm font-medium text-primary">SITUS RESMI</span>
            <span className="font-headline text-lg font-bold uppercase text-primary">
              Pemerintah Kabupaten Seram Bagian Timur
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden flex-col items-end text-xs text-muted-foreground lg:flex">
            <CurrentTime />
          </div>
          <div className="hidden lg:flex">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
          </div>
          <div className="lg:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
      <nav className="hidden h-12 w-full items-center justify-center bg-primary lg:flex">
        <div className="container flex h-full items-center justify-center">
            <MainNav />
        </div>
      </nav>
    </header>
  );
}
