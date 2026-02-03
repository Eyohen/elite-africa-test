import { ChevronLeft } from 'lucide-react';

interface BackToHomeButtonProps {
    onClick?: () => void;
    className?: string;
}

const BackToHomeButton: React.FC<BackToHomeButtonProps> = ({
    onClick,
    className = '',
}) => {
    return (
        <button
            type='button'
            onClick={onClick}
            className={`flex items-center gap-2 text-black text-sm leading-5 font-medium ${className}`}
        >
            <ChevronLeft />
            Back to Home
        </button>
    );
};

export default BackToHomeButton;
