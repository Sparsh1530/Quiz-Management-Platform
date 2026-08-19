package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.CategoryRequest;
import com.quizplatform.backend.dto.CategoryResponse;
import com.quizplatform.backend.service.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<CategoryResponse> createCategory(
            @Valid @RequestBody CategoryRequest request
    ) {
        CategoryResponse response = categoryService.createCategory(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories() {
        return ResponseEntity.ok(
                categoryService.getAllCategories()
        );
    }
    @PutMapping("/{id}")
public ResponseEntity<CategoryResponse> updateCategory(
        @PathVariable Long id,
        @Valid @RequestBody CategoryRequest request
) {
    return ResponseEntity.ok(
            categoryService.updateCategory(id, request)
    );
}
@DeleteMapping("/{id}")
public ResponseEntity<String> deleteCategory(
        @PathVariable Long id
) {
    categoryService.deleteCategory(id);

    return ResponseEntity.ok(
            "Category deleted successfully"
    );
}
@PatchMapping("/{id}/status")
public ResponseEntity<CategoryResponse> updateCategoryStatus(
        @PathVariable Long id,
        @RequestParam boolean active
) {
    return ResponseEntity.ok(
            categoryService.updateCategoryStatus(id, active)
    );
}
}