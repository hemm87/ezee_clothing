'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useToast } from '../hooks/useToast';
import Toast from './Toast';

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

const sampleReviews: Review[] = [
  {
    id: '1',
    userName: 'Rajesh Kumar',
    rating: 5,
    comment: 'Excellent quality fabric! The fit is perfect and the stitching is very neat. Highly recommend this product.',
    date: '2024-11-15',
    verified: true,
    helpful: 12,
  },
  {
    id: '2',
    userName: 'Priya Sharma',
    rating: 4,
    comment: 'Good product overall. The color is slightly different from the image but the material is great.',
    date: '2024-11-10',
    verified: true,
    helpful: 8,
  },
  {
    id: '3',
    userName: 'Amit Patel',
    rating: 5,
    comment: 'Worth every penny! Fast delivery and the packaging was excellent. Will buy again.',
    date: '2024-11-05',
    verified: false,
    helpful: 5,
  },
];

const StarRating = ({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${sizeClasses[size]} ${
            star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-[#f5f5f5]/20'
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export default function ProductReviews({ productId, productName }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const { toast, showToast, hideToast } = useToast();
  
  // Props available for future integration with real product data
  console.log('Product Reviews for:', productId, productName);

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100,
  }));

  const filteredReviews = filterRating
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newReview.comment.trim()) {
      showToast('Please write a review', 'error');
      return;
    }

    const review: Review = {
      id: Date.now().toString(),
      userName: 'You',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
      helpful: 0,
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
    setShowReviewForm(false);
    showToast('Review submitted successfully! 🎉', 'success');
  };

  return (
    <>
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-[#f5f5f5] uppercase tracking-tight">
              Reviews
            </h2>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-6 py-3 bg-[#f5f5f5] text-[#0a0a0a] font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-colors"
            >
              Write Review
            </motion.button>
          </div>

          {/* Review Form */}
          <AnimatePresence>
            {showReviewForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden"
              >
                <form
                  onSubmit={handleSubmitReview}
                  className="bg-[#1a1a1a] border border-white/10 p-6"
                >
                  <div className="mb-4">
                    <label className="block text-[#f5f5f5] font-semibold mb-2">
                      Your Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating })}
                          className="transition-transform hover:scale-110"
                        >
                          <svg
                            className={`w-8 h-8 ${
                              rating <= newReview.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-[#f5f5f5]/20'
                            }`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-[#f5f5f5] font-semibold mb-2">
                      Your Review
                    </label>
                    <textarea
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-[#f5f5f5] placeholder-[#f5f5f5]/40 focus:outline-none focus:border-[#4a4e4d] transition-colors resize-none"
                      placeholder="Share your experience with this product..."
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#f5f5f5] text-[#0a0a0a] font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-colors"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-6 py-3 border border-white/20 text-[#f5f5f5] font-semibold text-sm uppercase tracking-wider hover:border-white/40 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rating Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Average Rating */}
            <div className="bg-[#1a1a1a] border border-white/10 p-6 text-center">
              <div className="text-5xl font-black text-[#f5f5f5] mb-2">
                {averageRating.toFixed(1)}
              </div>
              <StarRating rating={Math.round(averageRating)} size="lg" />
              <p className="text-[#f5f5f5]/60 text-sm mt-3">
                Based on {reviews.length} reviews
              </p>
            </div>

            {/* Rating Distribution */}
            <div className="md:col-span-2 bg-[#1a1a1a] border border-white/10 p-6">
              <div className="space-y-3">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-16">
                      <span className="text-[#f5f5f5] text-sm">{rating}</span>
                      <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="flex-1 bg-[#0a0a0a] h-3 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full bg-yellow-400"
                      />
                    </div>
                    <button
                      onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                      className={`text-sm font-mono w-12 text-right transition-colors ${
                        filterRating === rating
                          ? 'text-[#4a4e4d] font-bold'
                          : 'text-[#f5f5f5]/60 hover:text-[#f5f5f5]'
                      }`}
                    >
                      {count}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Filter Info */}
          {filterRating && (
            <div className="mb-4 flex items-center justify-between bg-[#1a1a1a] border border-white/10 px-6 py-3">
              <p className="text-[#f5f5f5]">
                Showing {filteredReviews.length} {filterRating}-star reviews
              </p>
              <button
                onClick={() => setFilterRating(null)}
                className="text-[#4a4e4d] hover:text-[#f5f5f5] font-semibold text-sm uppercase tracking-wider transition-colors"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#1a1a1a] border border-white/10 p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#f5f5f5] font-semibold">
                        {review.userName}
                      </span>
                      {review.verified && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-mono">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <span className="text-[#f5f5f5]/40 text-sm font-mono">
                    {new Date(review.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>

                <p className="text-[#f5f5f5]/80 leading-relaxed mb-4">
                  {review.comment}
                </p>

                <div className="flex items-center gap-4 pt-3 border-t border-white/10">
                  <button className="flex items-center gap-2 text-[#f5f5f5]/60 hover:text-[#4a4e4d] transition-colors text-sm">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                      />
                    </svg>
                    <span>Helpful ({review.helpful})</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </>
  );
}
