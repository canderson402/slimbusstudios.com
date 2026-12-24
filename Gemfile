source "https://rubygems.org"

gem "jekyll", "~> 4.4"
gem "webrick", "~> 1.8" # used by "jekyll serve"
gem "bigdecimal" # no longer included with Ruby 3.4 and later

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.17"
  gem "jekyll-seo-tag", "~> 2.8"
  gem "jekyll-sitemap", "~> 1.4"
end

# Windows has no time zone data of its own
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
