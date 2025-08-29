/**
 * Tag Input Component
 * 
 * A specialized input component for managing tags with suggestions and validation.
 * 
 * Features:
 * - Real-time tag suggestions from API
 * - Keyboard navigation (Enter, Comma to add, Backspace to remove)
 * - Duplicate tag prevention
 * - Visual tag chips with remove functionality
 * - Debounced API calls for performance
 * - Accessibility support for screen readers
 * 
 * Architecture decisions:
 * - Uses debouncing to reduce API calls during typing
 * - Implements keyboard shortcuts for better UX
 * - Provides visual feedback for tag operations
 * - Separates tag logic from parent form components
 * - Uses controlled component pattern for parent communication
 */

import { useState, useEffect, useCallback } from 'react';
import { DMSTag } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { DMSApiService } from '@/services/api';
import Input from './Input';
import Button from './Button';

interface TagInputProps {
  label?: string;
  placeholder?: string;
  value: string[];
  onChange: (tags: string[]) => void;
  disabled?: boolean;
  className?: string;
  maxTags?: number;
}

/**
 * Tag Input Component
 * 
 * Provides an interface for adding and managing tags with API suggestions.
 */
const TagInput = ({ 
  label = "Tags",
  placeholder = "Enter tag and press Enter",
  value = [],
  onChange,
  disabled = false,
  className = "",
  maxTags = 10
}: TagInputProps) => {
  const { token } = useAuth();
  const [currentTag, setCurrentTag] = useState<string>('');
  const [suggestions, setSuggestions] = useState<DMSTag[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

  /**
   * Debounced function to fetch tag suggestions from API
   */
  const fetchSuggestions = useCallback(
    async (searchTerm: string) => {
      if (!token || searchTerm.length < 2) {
        setSuggestions([]);
        return;
      }

      setIsLoadingSuggestions(true);
      
      try {
        const response = await DMSApiService.getDocumentTags(
          { term: searchTerm },
          token
        );
        
        if (response.success) {
          // Filter out tags that are already selected
          const filteredSuggestions = (response.data || []).filter(
            suggestion => !value.includes(suggestion.tag_name)
          );
          setSuggestions(filteredSuggestions);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Failed to fetch tag suggestions:', error);
        setSuggestions([]);
      } finally {
        setIsLoadingSuggestions(false);
      }
    },
    [token, value]
  );

  /**
   * Debounced effect for tag suggestions
   */
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentTag.trim()) {
        fetchSuggestions(currentTag.trim());
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [currentTag, fetchSuggestions]);

  /**
   * Validates and adds a new tag
   */
  const addTag = (tagToAdd: string) => {
    const tag = tagToAdd.trim();
    
    if (!tag) return;
    
    if (value.includes(tag)) {
      return; // Duplicate tag
    }
    
    if (value.length >= maxTags) {
      return; // Max tags reached
    }

    onChange([...value, tag]);
    setCurrentTag('');
    setShowSuggestions(false);
  };

  /**
   * Removes a tag from the list
   */
  const removeTag = (tagToRemove: string) => {
    onChange(value.filter(tag => tag !== tagToRemove));
  };

  /**
   * Handles keyboard events for tag input
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
      case ',':
        e.preventDefault();
        addTag(currentTag);
        break;
      case 'Backspace':
        if (currentTag === '' && value.length > 0) {
          // Remove last tag when backspace is pressed on empty input
          removeTag(value[value.length - 1]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        break;
    }
  };

  /**
   * Handles suggestion selection
   */
  const selectSuggestion = (suggestion: DMSTag) => {
    addTag(suggestion.tag_name);
  };

  /**
   * Handles input blur to hide suggestions
   */
  const handleInputBlur = () => {
    // Delay hiding suggestions to allow for click events
    setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-secondary-700">
        {label}
        {maxTags && (
          <span className="text-xs text-secondary-500 ml-2">
            ({value.length}/{maxTags} tags)
          </span>
        )}
      </label>
      
      {/* Tag Input with Suggestions */}
      <div className="relative">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder={disabled || value.length >= maxTags ? 'Maximum tags reached' : placeholder}
              value={currentTag}
              onChange={setCurrentTag}
              onKeyDown={handleKeyDown}
              onBlur={handleInputBlur}
              disabled={disabled || value.length >= maxTags}
              className="pr-8"
            />
            
            {/* Loading indicator */}
            {isLoadingSuggestions && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin h-4 w-4 border-2 border-primary-600 border-t-transparent rounded-full"></div>
              </div>
            )}
          </div>
          
          <Button
            type="button"
            variant="outline"
            onClick={() => addTag(currentTag)}
            disabled={!currentTag.trim() || disabled || value.length >= maxTags}
          >
            Add
          </Button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-secondary-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                className="w-full px-4 py-2 text-left hover:bg-secondary-50 focus:bg-secondary-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
                onClick={() => selectSuggestion(suggestion)}
              >
                <span className="text-secondary-800">{suggestion.tag_name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Tag List */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {value.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm transition-colors duration-200"
            >
              {tag}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-2 text-primary-600 hover:text-primary-800 focus:outline-none focus:text-primary-800"
                  aria-label={`Remove ${tag} tag`}
                >
                  ×
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Helper Text */}
      <div className="text-xs text-secondary-500">
        Press Enter or comma to add tags. Use Backspace to remove the last tag.
      </div>
    </div>
  );
};

export default TagInput;
