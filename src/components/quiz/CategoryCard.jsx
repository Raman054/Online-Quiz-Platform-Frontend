// CategoryCard.jsx - Card component to display quiz category
import { Link } from 'react-router-dom';

function CategoryCard(props) {
    // Get category data from props
    const category = props.category;
    const id = category.id;
    const name = category.name;
    const icon = category.icon;
    const color = category.color;
    const count = category.count;

    // Build the link URL
    const linkUrl = '/dashboard?category=' + id;

    // Build the card class
    const cardClass = 'group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ' + color + ' text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300';

    return (
        <Link to={linkUrl} className={cardClass}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white" />
                <div className="absolute -left-4 -bottom-4 w-32 h-32 rounded-full bg-white" />
            </div>

            {/* Content */}
            <div className="relative">
                <span className="text-4xl mb-3 block">{icon}</span>
                <h3 className="text-xl font-bold mb-1">{name}</h3>
                <p className="text-white/80 text-sm">{count} quizzes available</p>
            </div>

            {/* Hover Arrow */}
            <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </Link>
    );
}

export default CategoryCard;
