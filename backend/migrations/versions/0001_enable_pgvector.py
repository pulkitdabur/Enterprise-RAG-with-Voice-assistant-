"""Enable pgvector for future embedding columns.

Revision ID: 0001_enable_pgvector
Revises:
Create Date: 2026-11-07
"""
from typing import Sequence, Union

from alembic import op

revision: str = "0001_enable_pgvector"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("CREATE EXTENSION IF NOT EXISTS vector")


def downgrade() -> None:
    # Other application objects may depend on this extension; keep it installed.
    pass
