import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'GitHub', icon: <Github size={20} />, href: 'https://github.com/DINESHSURRYA' },
        { name: 'LinkedIn', icon: <Linkedin size={20} />, href: '#' },
        { name: 'Twitter', icon: <Twitter size={20} />, href: '#' },
        { name: 'Email', icon: <Mail size={20} />, href: 'mailto:contact@example.com' },
    ];

    return (
        <footer className="w-full bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-800 transition-colors py-8 md:py-12 mt-12">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl flex flex-col items-center">
                <h2 className="text-2xl font-bold tracking-tighter text-indigo-600 dark:text-indigo-400 mb-6">
                    DS.
                </h2>

                <div className="flex gap-6 mb-8">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.name}
                            className="text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                    &copy; {currentYear} Dinesh Surrya. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
