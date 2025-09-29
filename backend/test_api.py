#!/usr/bin/env python3
"""
Simple API test script to verify the backend is working
"""

import requests
import json
import time

def test_api():
    """Test the API endpoints"""
    base_url = "http://localhost:8000"
    
    print("🧪 Testing eCFR Analyzer API...")
    
    # Test root endpoint
    try:
        response = requests.get(f"{base_url}/")
        if response.status_code == 200:
            print("✅ Root endpoint working")
        else:
            print(f"❌ Root endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Root endpoint error: {e}")
    
    # Test agencies endpoint
    try:
        response = requests.get(f"{base_url}/api/agencies")
        if response.status_code == 200:
            agencies = response.json()
            print(f"✅ Agencies endpoint working - {len(agencies)} agencies found")
        else:
            print(f"❌ Agencies endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Agencies endpoint error: {e}")
    
    # Test snapshots endpoint
    try:
        response = requests.get(f"{base_url}/api/snapshots")
        if response.status_code == 200:
            snapshots = response.json()
            print(f"✅ Snapshots endpoint working - {len(snapshots)} snapshots found")
        else:
            print(f"❌ Snapshots endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Snapshots endpoint error: {e}")
    
    # Test API docs
    try:
        response = requests.get(f"{base_url}/docs")
        if response.status_code == 200:
            print("✅ API documentation available")
        else:
            print(f"❌ API docs failed: {response.status_code}")
    except Exception as e:
        print(f"❌ API docs error: {e}")
    
    print("\n🎉 API testing complete!")

if __name__ == "__main__":
    test_api()
