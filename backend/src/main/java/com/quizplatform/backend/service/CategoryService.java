package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.CategoryRequest;
import com.quizplatform.backend.dto.CategoryResponse;
import com.quizplatform.backend.entity.Category;
import com.quizplatform.backend.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public CategoryResponse createCategory(CategoryRequest request) {

        if (categoryRepository.existsByNameIgnoreCase(request.getName())) {
            throw new RuntimeException("Category already exists");
        }

        Category category = new Category(
                request.getName(),
                request.getDescription()
        );

        Category savedCategory = categoryRepository.save(category);

        return mapToResponse(savedCategory);
    }

    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private CategoryResponse mapToResponse(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getDescription(),
                category.isActive(),
                category.getCreatedAt()
        );
    }
    public CategoryResponse updateCategory(
        Long id,
        CategoryRequest request
) {

    Category category = categoryRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Category not found")
            );

    categoryRepository.findByNameIgnoreCase(request.getName())
            .ifPresent(existingCategory -> {
                if (!existingCategory.getId().equals(id)) {
                    throw new RuntimeException("Category already exists");
                }
            });

    category.setName(request.getName());
    category.setDescription(request.getDescription());

    Category updatedCategory = categoryRepository.save(category);

    return mapToResponse(updatedCategory);
}
public void deleteCategory(Long id) {

    Category category = categoryRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Category not found")
            );

    categoryRepository.delete(category);
}
public CategoryResponse updateCategoryStatus(Long id, boolean active) {

    Category category = categoryRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Category not found")
            );

    category.setActive(active);

    Category updatedCategory = categoryRepository.save(category);

    return mapToResponse(updatedCategory);
}
}