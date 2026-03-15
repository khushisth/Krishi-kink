import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter } from 'react-icons/fi';
import productService from '../services/productService';
import categoryService from '../services/categoryService';
import ProductCard from '../components/products/ProductCard';
import Loader from '../components/common/Loader';
import useTranslation from '../hooks/useTranslation';

const Products = () => {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const [showFilters, setShowFilters] = useState(false);

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('category') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
    const [organic, setOrganic] = useState(searchParams.get('organic') === 'true');
    const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'created_at');
    const [order, setOrder] = useState(searchParams.get('order') || 'desc');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const params = Object.fromEntries(searchParams);
            const response = await productService.getAll(params);
            setProducts(response.data || []);
            setPagination(response.pagination || {});
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    }, [searchParams]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const fetchCategories = async () => {
        try {
            const response = await categoryService.getAll();
            setCategories(response.data || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        updateFilters({ search, page: 1 });
    };

    const updateFilters = (newFilters) => {
        const params = new URLSearchParams(searchParams);
        Object.keys(newFilters).forEach(key => {
            if (newFilters[key]) {
                params.set(key, newFilters[key]);
            } else {
                params.delete(key);
            }
        });
        setSearchParams(params);
    };

    const clearFilters = () => {
        setSearch('');
        setCategory('');
        setMinPrice('');
        setMaxPrice('');
        setOrganic(false);
        setSortBy('created_at');
        setOrder('desc');
        setSearchParams({});
    };

    const handlePageChange = (page) => {
        updateFilters({ page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('products.title')}</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{t('products.subtitle')}</p>
            </div>

            <form className="flex flex-wrap gap-3 mb-6" onSubmit={handleSearch}>
                <div className="flex-1 min-w-[200px] relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('products.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                </div>
                <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
                    {t('products.search')}
                </button>
                <button 
                    type="button" 
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <FiFilter /> {t('products.filters')}
                </button>
            </form>

            {showFilters && (
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">{t('products.category')}</label>
                        <select 
                            value={category} 
                            onChange={(e) => {
                                setCategory(e.target.value);
                                updateFilters({ category: e.target.value, page: 1 });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                            <option value="">{t('products.allCategories')}</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">{t('products.priceRange')}</label>
                        <div className="flex gap-2 items-center">
                            <input
                                type="number"
                                placeholder={t('products.min')}
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                onBlur={() => updateFilters({ minPrice, page: 1 })}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <span className="text-gray-500">-</span>
                            <input
                                type="number"
                                placeholder={t('products.max')}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                onBlur={() => updateFilters({ maxPrice, page: 1 })}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">{t('products.sortBy')}</label>
                        <select 
                            value={`${sortBy}-${order}`}
                            onChange={(e) => {
                                const [newSortBy, newOrder] = e.target.value.split('-');
                                setSortBy(newSortBy);
                                setOrder(newOrder);
                                updateFilters({ sortBy: newSortBy, order: newOrder, page: 1 });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                            <option value="created_at-desc">{t('products.newestFirst')}</option>
                            <option value="created_at-asc">{t('products.oldestFirst')}</option>
                            <option value="price-asc">{t('products.priceLowHigh')}</option>
                            <option value="price-desc">{t('products.priceHighLow')}</option>
                            <option value="name-asc">{t('products.nameAZ')}</option>
                            <option value="name-desc">{t('products.nameZA')}</option>
                        </select>
                    </div>

                    <div className="flex items-end gap-4">
                        <label className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                            <input
                                type="checkbox"
                                checked={organic}
                                onChange={(e) => {
                                    setOrganic(e.target.checked);
                                    updateFilters({ organic: e.target.checked || '', page: 1 });
                                }}
                                className="w-4 h-4"
                            />
                            {t('products.organicOnly')}
                        </label>
                        <button className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200" onClick={clearFilters}>
                            {t('products.clearFilters')}
                        </button>
                    </div>
                </div>
            )}

            {loading ? (
                <Loader text={t('products.loading')} />
            ) : products.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-gray-500 dark:text-gray-400 mb-4">{t('products.noProducts')}</p>
                    <button className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg" onClick={clearFilters}>
                        {t('products.clearFilters')}
                    </button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {pagination.totalPages > 1 && (
                        <div className="flex items-center justify-center gap-4 mt-8">
                            <button
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                                disabled={!pagination.hasPrevPage}
                                onClick={() => handlePageChange(pagination.page - 1)}
                            >
                                {t('products.previous')}
                            </button>
                            <span className="text-gray-600 dark:text-gray-400">
                                {t('products.pageOf', { page: pagination.page, total: pagination.totalPages })}
                            </span>
                            <button
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                                disabled={!pagination.hasNextPage}
                                onClick={() => handlePageChange(pagination.page + 1)}
                            >
                                {t('products.next')}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Products;
