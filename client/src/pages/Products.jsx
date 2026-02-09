import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter } from 'react-icons/fi';
import productService from '../services/productService';
import categoryService from '../services/categoryService';
import ProductCard from '../components/products/ProductCard';
import Loader from '../components/common/Loader';
import useTranslation from '../hooks/useTranslation';
import './Products.css';

const Products = () => {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const [showFilters, setShowFilters] = useState(false);

    // Filter states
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

    useEffect(() => {
        fetchProducts();
    }, [searchParams]);

    const fetchCategories = async () => {
        try {
            const response = await categoryService.getAll();
            setCategories(response.data || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchProducts = async () => {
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
        <div className="products-page">
            <div className="products-container">
                <div className="products-header">
                    <h1>{t('products.title')}</h1>
                    <p>{t('products.subtitle')}</p>
                </div>

                {/* Search Bar */}
                <form className="search-bar" onSubmit={handleSearch}>
                    <FiSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder={t('products.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">{t('products.search')}</button>
                    <button 
                        type="button" 
                        className="btn btn-secondary filter-toggle"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <FiFilter /> {t('products.filters')}
                    </button>
                </form>

                {/* Filters */}
                <div className={`filters-panel ${showFilters ? 'active' : ''}`}>
                    <div className="filter-group">
                        <label>{t('products.category')}</label>
                        <select 
                            value={category} 
                            onChange={(e) => {
                                setCategory(e.target.value);
                                updateFilters({ category: e.target.value, page: 1 });
                            }}
                        >
                            <option value="">{t('products.allCategories')}</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>{t('products.priceRange')}</label>
                        <div className="price-inputs">
                            <input
                                type="number"
                                placeholder={t('products.min')}
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                onBlur={() => updateFilters({ minPrice, page: 1 })}
                            />
                            <span>-</span>
                            <input
                                type="number"
                                placeholder={t('products.max')}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                onBlur={() => updateFilters({ maxPrice, page: 1 })}
                            />
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>{t('products.sortBy')}</label>
                        <select 
                            value={`${sortBy}-${order}`}
                            onChange={(e) => {
                                const [newSortBy, newOrder] = e.target.value.split('-');
                                setSortBy(newSortBy);
                                setOrder(newOrder);
                                updateFilters({ sortBy: newSortBy, order: newOrder, page: 1 });
                            }}
                        >
                            <option value="created_at-desc">{t('products.newestFirst')}</option>
                            <option value="created_at-asc">{t('products.oldestFirst')}</option>
                            <option value="price-asc">{t('products.priceLowHigh')}</option>
                            <option value="price-desc">{t('products.priceHighLow')}</option>
                            <option value="name-asc">{t('products.nameAZ')}</option>
                            <option value="name-desc">{t('products.nameZA')}</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={organic}
                                onChange={(e) => {
                                    setOrganic(e.target.checked);
                                    updateFilters({ organic: e.target.checked || '', page: 1 });
                                }}
                            />
                            {t('products.organicOnly')}
                        </label>
                    </div>

                    <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
                        {t('products.clearFilters')}
                    </button>
                </div>

                {/* Products Grid */}
                {loading ? (
                    <Loader text={t('products.loading')} />
                ) : products.length === 0 ? (
                    <div className="no-products">
                        <p>{t('products.noProducts')}</p>
                        <button className="btn btn-primary" onClick={clearFilters}>
                            {t('products.clearFilters')}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="products-grid">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="btn btn-secondary btn-sm"
                                    disabled={!pagination.hasPrevPage}
                                    onClick={() => handlePageChange(pagination.page - 1)}
                                >
                                    {t('products.previous')}
                                </button>
                                <span className="page-info">
                                    {t('products.pageOf', { page: pagination.page, total: pagination.totalPages })}
                                </span>
                                <button
                                    className="btn btn-secondary btn-sm"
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
        </div>
    );
};

export default Products;
