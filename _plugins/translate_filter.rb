module TranslateFilter
  def translate(input)
    return "[empty]" if input.nil? || input.to_s.empty?
    
    key_str = input.to_s.strip
    
    # Get the translations data  
    site = @context.registers[:site]
    translations = site.data['translations']
    
    if translations.nil?
      return "[no-data]"
    end
    
    # Get current language
    page = @context.environments[0]['page']
    lang = (page && page['lang']) ? page['lang'].to_s : 'en'
    
    # Navigate to the translation value
    parts = key_str.split('.')
    current = translations
    
    parts.each do |part|
      if current.is_a?(Hash)
        current = current[part]
      else
        return "[path-fail: #{key_str}]"
      end
      
      if current.nil?
        return "[not-found: #{key_str}]"
      end
    end
    
    # Current should be a hash with language keys
    if current.is_a?(Hash)
      result = current[lang] || current['en']
      return result.to_s if result
      return "[no-lang: #{lang}]"
    else
      # Return the string as-is
      return current.to_s
    end
  end
end

Liquid::Template.register_filter(TranslateFilter)
