import { Link, useLocation } from 'react-router-dom';
import { cn } from '~/lib/utils';
import { buttonVariants } from './ui/button';

interface MyNavLinkProps {
    to: string;
    label: string;
}

/** Pages differ only in `?page=`, which NavLink ignores when it looks for the active link. */
export function MyNavLink({ to, label }: MyNavLinkProps) {
    const { search } = useLocation();
    const isActive = new URLSearchParams(search).get('page') === new URLSearchParams(to).get('page');

    return (
        <Link
            to={to || '/'}
            aria-current={isActive ? 'page' : undefined}
            className={cn(buttonVariants({ variant: isActive ? 'secondary' : 'ghost' }))}
        >
            {label}
        </Link>
    );
}
