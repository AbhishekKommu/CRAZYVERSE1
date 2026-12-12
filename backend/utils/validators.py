import re
def valid_username(u): return bool(re.fullmatch(r'[A-Za-z0-9_]{3,20}', u or ''))
def valid_email(e): return bool(re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', e or ''))
def valid_password(p): return isinstance(p, str) and len(p) >= 6
