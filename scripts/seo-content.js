import { fallbackBlogPosts } from '../src/data/blogPosts.ts';
import { getCaseStudiesForRegion, getCaseStudyDetails } from '../src/data/caseStudies.ts';
export const regions = ['lk','pk','int','uk'];
export const blogEntries = fallbackBlogPosts.map(post => ({post, region: regions.includes(post.region) ? post.region : 'int'}));
export const projectEntries = [...new Map(regions.flatMap(region => getCaseStudiesForRegion(region).map(item => ({region, project:getCaseStudyDetails(item.slug)}))).filter(item=>item.project).map(item=>[item.project.slug,item])).values()].map(item => {
  const preferred = item.project.region;
  const region = regions.includes(preferred) && getCaseStudiesForRegion(preferred).some(p=>p.slug===item.project.slug) ? preferred : item.region;
  return {...item,region};
});
