import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * @openapi
 * /api/posts/{id}:
 *   get:
 *     description: Get a post by ID
 */
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id)
    if (isNaN(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })

    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true }
    })

    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json({ data: post })
  } catch (error) {
    console.error('Failed to fetch post:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

/**
 * @openapi
 * /api/posts/{id}:
 *   put:
 *     description: Update a post
 */
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id)
    if (isNaN(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })

    const body = await request.json()
    // Auth guard placeholder
    // if (!authenticated) ...

    const post = await prisma.post.update({
      where: { id },
      data: body
    })

    return NextResponse.json({ data: post })
  } catch (error: any) {
    console.error('Failed to update post:', error)
    if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

/**
 * @openapi
 * /api/posts/{id}:
 *   delete:
 *     description: Delete a post
 */
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id)
    if (isNaN(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })

    // Auth guard placeholder
    // if (!authenticated) ...

    await prisma.post.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Deleted successfully' })
  } catch (error: any) {
    console.error('Failed to delete post:', error)
    if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
