import httpx
import asyncio
from typing import Dict, List, Optional, Any
from datetime import date
import json

class ECFRClient:
    """Client for interacting with the eCFR API"""
    
    def __init__(self):
        self.base_url = "https://www.ecfr.gov"
        self.timeout = 30.0
    
    async def get_agencies(self) -> Dict[str, Any]:
        """Fetch all agencies from the eCFR API"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.get(f"{self.base_url}/api/admin/v1/agencies.json")
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching agencies: {e}")
                return {"agencies": []}
    
    async def get_title_structure(self, snapshot_date: date, title_number: int) -> Optional[Dict[str, Any]]:
        """Fetch title structure for a specific date and title"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                url = f"{self.base_url}/api/versioner/v1/structure/{snapshot_date}/title-{title_number}.json"
                response = await client.get(url)
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching title {title_number} structure: {e}")
                return None
    
    async def get_title_full_xml(self, snapshot_date: date, title_number: int) -> Optional[str]:
        """Fetch full XML for a title"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                url = f"{self.base_url}/api/versioner/v1/full/{snapshot_date}/title-{title_number}.xml"
                response = await client.get(url)
                response.raise_for_status()
                return response.text
            except httpx.HTTPError as e:
                print(f"Error fetching title {title_number} XML: {e}")
                return None
    
    async def get_section_text(self, snapshot_date: date, title_number: int, section_data: Dict[str, Any]) -> Optional[str]:
        """Fetch text content for a specific section"""
        # This is a simplified implementation
        # In practice, you'd need to parse the XML and extract the specific section
        try:
            # For now, return a placeholder
            return f"Section text for {section_data.get('citation', 'Unknown')} on {snapshot_date}"
        except Exception as e:
            print(f"Error fetching section text: {e}")
            return None
    
    async def get_titles(self) -> Dict[str, Any]:
        """Fetch all titles information"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.get(f"{self.base_url}/api/versioner/v1/titles.json")
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching titles: {e}")
                return {"titles": []}
    
    async def search_content(self, query: str, **kwargs) -> Dict[str, Any]:
        """Search content using the eCFR search API"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                params = {"query": query}
                params.update(kwargs)
                response = await client.get(f"{self.base_url}/api/search/v1/results", params=params)
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error searching content: {e}")
                return {"results": [], "meta": {"total_count": 0}}
    
    async def get_title_versions(self, title_number: int, **kwargs) -> Dict[str, Any]:
        """Get content versions for a title"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                params = kwargs
                response = await client.get(
                    f"{self.base_url}/api/versioner/v1/versions/title-{title_number}.json",
                    params=params
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching title versions for {title_number}: {e}")
                return {'content_versions': [], 'meta': {}}
    
    async def get_corrections(self, **kwargs) -> Dict[str, Any]:
        """Get eCFR corrections"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.get(f"{self.base_url}/api/admin/v1/corrections.json", params=kwargs)
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching corrections: {e}")
                return {'ecfr_corrections': []}
    
    async def get_ancestry(self, date: date, title_number: int, **kwargs) -> List[Dict[str, Any]]:
        """Get ancestry for a specific title and date"""
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                params = kwargs
                response = await client.get(
                    f"{self.base_url}/api/versioner/v1/ancestry/{date}/title-{title_number}.json",
                    params=params
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error fetching ancestry for title {title_number}: {e}")
                return []
